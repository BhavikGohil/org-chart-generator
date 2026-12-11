import { generateOrgChartHtml } from "@/src/lib/orgChartRenderer";
import type { EmployeeInput } from "@/src/lib/orgChartRenderer";

export const maxDuration = 60; // seconds (Vercel Pro / self-hosted)

interface PhotoEntry { name: string; dataUrl: string; }

// chromium-min downloads the binary from this URL on cold start and caches in /tmp.
// Pin the URL to the same version as @sparticuz/chromium-min (v147).
// Override via CHROMIUM_URL env var on Vercel if you mirror the binary elsewhere.
const CHROMIUM_BINARY_URL =
  process.env.CHROMIUM_URL ??
  "https://github.com/Sparticuz/chromium/releases/download/v147.0.0/chromium-v147.0.0-pack.x64.tar";

async function launchBrowser() {
  if (process.env.VERCEL) {
    const [{ default: puppeteerCore }, { default: chromium }] = await Promise.all([
      import("puppeteer-core"),
      import("@sparticuz/chromium-min"),
    ]);
    return puppeteerCore.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(CHROMIUM_BINARY_URL),
      headless: true,
    });
  }
  // Local development — puppeteer ships its own Chrome
  const { default: puppeteer } = await import("puppeteer");
  return puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
}

export async function POST(req: Request) {
  try {
    const {
      employees,
      companyName = "Information Technologies",
      logoDataUrl,
      photos = [],
    } = await req.json() as {
      employees: EmployeeInput[];
      companyName?: string;
      logoDataUrl?: string;
      photos?: PhotoEntry[];
    };

    if (!Array.isArray(employees) || employees.length === 0) {
      return new Response("employees array is required", { status: 400 });
    }

    // Resolve logo
    let logoUri = logoDataUrl || "";
    if (!logoUri) {
      const fs   = (await import("fs")).default;
      const path = (await import("path")).default;
      const file = path.join(process.cwd(), "public", "logo.png");
      if (fs.existsSync(file))
        logoUri = `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`;
    }

    // Build photoMap from client-supplied base64 data
    const photoMap = new Map<string, string>();
    photos.forEach(({ name, dataUrl }) => {
      photoMap.set(name.replace(/\s+/g, " ").trim().toLowerCase(), dataUrl);
    });

    const html = generateOrgChartHtml({ employees, companyName, logoUri, photoMap });

    const browser = await launchBrowser();
    const page    = await browser.newPage();
    await page.setContent(html, { waitUntil: "load" });
    await page.emulateMediaType("print");

    const pdfBuffer = await page.pdf({
      format: "A4",
      landscape: true,
      printBackground: true,
      margin: { top: "0", bottom: "0", left: "0", right: "0" },
    });
    await browser.close();

    return new Response(Buffer.from(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="org-chart.pdf"`,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(message, { status: 500 });
  }
}
