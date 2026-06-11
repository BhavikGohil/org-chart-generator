import fs from "fs";
import path from "path";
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

    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(message, { status: 500 });
  }
}
