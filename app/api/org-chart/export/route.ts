import fs from "fs";
import path from "path";
import puppeteer from "puppeteer";
import { generateOrgChartHtml, loadPhotos, EmployeeInput } from "@/src/lib/orgChartRenderer";

export async function POST(req: Request) {
  try {
    const { employees, companyName = "Vedlogic Technologies" } = await req.json() as {
      employees: EmployeeInput[];
      companyName?: string;
    };

    if (!Array.isArray(employees) || employees.length === 0) {
      return new Response("employees array is required", { status: 400 });
    }

    const logoUri = `data:image/png;base64,${fs.readFileSync(
      path.join(process.cwd(), "public", "logo.png")
    ).toString("base64")}`;

    const photoMap = loadPhotos(employees);
    const html = generateOrgChartHtml({ employees, companyName, logoUri, photoMap });

    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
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
