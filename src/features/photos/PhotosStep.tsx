"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Images, Trash2, UploadCloud, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useWizardStore } from "@/src/store/useWizardStore";

export default function PhotosStep() {
  const { uploadedPhotoNames, addPhotoNames, removePhotoName } = useWizardStore();
  const [uploading, setUploading]   = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const uploadFiles = useCallback(async (files: File[]) => {
    const allowed = files.filter((f) => /\.(jpg|jpeg)$/i.test(f.name));
    const rejected = files.length - allowed.length;
    if (rejected > 0) toast.warning(`${rejected} file(s) skipped — only JPG/JPEG allowed.`);
    if (allowed.length === 0) return;

    setUploading(true);
    try {
      const fd = new FormData();
      allowed.forEach((f) => fd.append("photos", f));
      const res = await fetch("/api/uploads/photos", { method: "POST", body: fd });
      if (!res.ok) throw new Error(await res.text());
      const { saved } = await res.json() as { saved: string[] };
      addPhotoNames(saved);
      toast.success(`${saved.length} photo(s) uploaded.`);
    } catch {
      toast.error("Photo upload failed.");
    } finally {
      setUploading(false);
    }
  }, [addPhotoNames]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/jpeg": [".jpg", ".jpeg"] },
    multiple: true,
    onDrop: uploadFiles,
  });

  const handleDelete = async (name: string) => {
    try {
      await fetch("/api/uploads/photos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      removePhotoName(name);
      toast.success(`Photo for "${name}" removed.`);
    } catch {
      toast.error("Delete failed.");
    }
  };

  const filtered = uploadedPhotoNames.filter((n) =>
    n.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Images className="size-6 text-primary" />
          Employee Photos
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Upload JPG photos named exactly as the employee name (e.g. <code className="bg-muted px-1 rounded text-xs">Ajay Rathod.jpg</code>).
          Existing photos are automatically replaced.
        </p>
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-10 cursor-pointer transition-colors
          ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/40"}`}
      >
        <input {...getInputProps()} />
        <UploadCloud className={`size-12 ${isDragActive ? "text-primary" : "text-muted-foreground"}`} />
        <div className="text-center">
          <p className="font-semibold">{isDragActive ? "Drop photos here" : "Drag & drop photos here"}</p>
          <p className="text-sm text-muted-foreground mt-1">or click to browse · JPG / JPEG only</p>
        </div>
        {uploading && <p className="text-sm text-primary animate-pulse">Uploading…</p>}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4">
        <Badge variant="secondary" className="text-sm px-3 py-1">
          {uploadedPhotoNames.length} photo{uploadedPhotoNames.length !== 1 ? "s" : ""} uploaded
        </Badge>
        {uploadedPhotoNames.length > 0 && (
          <span className="text-xs text-muted-foreground">
            Scroll down to manage individual photos
          </span>
        )}
      </div>

      {/* Photo grid */}
      {uploadedPhotoNames.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div>
                <CardTitle>Uploaded Photos</CardTitle>
                <CardDescription>Showing {filtered.length} of {uploadedPhotoNames.length}</CardDescription>
              </div>
              <div className="relative w-56">
                <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search employee…"
                  className="pl-8 h-8 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button onClick={() => setSearchTerm("")} className="absolute right-2 top-2">
                    <X className="size-3.5 text-muted-foreground" />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filtered.map((name) => (
                <div
                  key={name}
                  className="group relative rounded-lg border bg-muted/30 p-3 flex flex-col items-center gap-2 hover:border-primary/50 transition-colors"
                >
                  {/* Avatar placeholder */}
                  <div className="size-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-bold text-lg overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/employee/${encodeURIComponent(name)}.jpg`}
                      alt={name}
                      className="size-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <span className="absolute text-primary font-bold">
                      {name.split(" ").slice(0, 2).map((w) => w[0]?.toUpperCase()).join("")}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-center line-clamp-2 leading-tight">{name}</p>
                  <Button
                    variant="destructive"
                    size="icon-xs"
                    className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleDelete(name)}
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
