import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("logo") as File | null;

    if (!file) return new Response("No file provided", { status: 400 });
    if (!file.name.toLowerCase().endsWith(".png")) {
      return new Response("Only PNG files are allowed", { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const dest = path.join(process.cwd(), "public", "logo.png");
    fs.writeFileSync(dest, buffer);

    return Response.json({ url: `/logo.png?t=${Date.now()}` });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return new Response(msg, { status: 500 });
  }
}
