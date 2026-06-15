import fs from "fs";
import path from "path";

const PHOTO_DIR = path.join(process.cwd(), "public", "employee");

function ensureDir() {
  if (!fs.existsSync(PHOTO_DIR)) fs.mkdirSync(PHOTO_DIR, { recursive: true });
}

/** GET – return list of uploaded employee photo names (without extension) */
export async function GET() {
  ensureDir();
  const files = fs.readdirSync(PHOTO_DIR);
  const names = files
    .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
    .map((f) => f.replace(/\.[^.]+$/, "").replace(/\s+/g, " ").trim());
  return Response.json({ names });
}

/** POST – upload one or more photos (field name: "photos") */
export async function POST(req: Request) {
  try {
    ensureDir();
    const formData = await req.formData();
    const files = formData.getAll("photos") as File[];

    if (files.length === 0) return new Response("No files provided", { status: 400 });

    const saved: string[] = [];

    for (const file of files) {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      if (!["jpg", "jpeg", "png", "webp"].includes(ext)) continue;

      // Employee name = filename without extension (spaces preserved)
      const empName = file.name.replace(/\.[^.]+$/, "").replace(/\s+/g, " ").trim();
      if (!empName) continue;

      // Remove any existing photo for this employee (case-insensitive)
      const existing = fs.readdirSync(PHOTO_DIR).find(
        (f) => f.replace(/\.[^.]+$/, "").replace(/\s+/g, " ").trim().toLowerCase() ===
          empName.toLowerCase()
      );
      if (existing) fs.unlinkSync(path.join(PHOTO_DIR, existing));

      const buffer = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(path.join(PHOTO_DIR, `${empName}.${ext}`), buffer);
      saved.push(empName);
    }

    return Response.json({ saved });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return new Response(msg, { status: 500 });
  }
}

/** DELETE – remove a photo by employee name */
export async function DELETE(req: Request) {
  try {
    ensureDir();
    const { name } = (await req.json()) as { name: string };
    if (!name) return new Response("name required", { status: 400 });

    const match = fs.readdirSync(PHOTO_DIR).find(
      (f) => f.replace(/\.[^.]+$/, "").replace(/\s+/g, " ").trim().toLowerCase() ===
        name.replace(/\s+/g, " ").trim().toLowerCase()
    );
    if (match) fs.unlinkSync(path.join(PHOTO_DIR, match));

    return Response.json({ deleted: name });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return new Response(msg, { status: 500 });
  }
}
