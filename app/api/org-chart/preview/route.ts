import { generateOrgChartHtml } from "@/src/lib/orgChartRenderer";
import type { EmployeeInput } from "@/src/lib/orgChartRenderer";

interface PhotoEntry { name: string; dataUrl: string; }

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

    // Resolve logo: use client-supplied data URL, or fall back to disk
    let logoUri = logoDataUrl || "";
    if (!logoUri) {
      const fs   = (await import("fs")).default;
      const path = (await import("path")).default;
      const file = path.join(process.cwd(), "public", "logo.png");
      if (fs.existsSync(file))
        logoUri = `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`;
    }

    // Build photoMap from client-supplied base64 entries
    const photoMap = new Map<string, string>();
    photos.forEach(({ name, dataUrl }) => {
      photoMap.set(name.replace(/\s+/g, " ").trim().toLowerCase(), dataUrl);
    });

    const html = generateOrgChartHtml({ employees, companyName, logoUri, photoMap });
    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(message, { status: 500 });
  }
}
