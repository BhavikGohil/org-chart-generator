"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Images, Trash2, UploadCloud, Search, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useWizardStore } from "@/src/store/useWizardStore";
import { compressImage } from "@/src/utils/compressImage";
import { normalizeName } from "@/src/utils/normalizeName";

export default function PhotosStep() {
  const { photos, addPhotos, removePhoto } = useWizardStore();
  const [processing, setProcessing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const processFiles = useCallback(
    async (files: File[]) => {
      const allowed = files.filter((f) => /\.(jpg|jpeg)$/i.test(f.name));
      if (files.length - allowed.length > 0)
        toast.warning(
          `${files.length - allowed.length} file(s) skipped — JPG/JPEG only.`,
        );
      if (allowed.length === 0) return;

      setProcessing(true);
      try {
        const entries = await Promise.all(
          allowed.map(async (f) => {
            const name = normalizeName(f.name);
            const dataUrl = await compressImage(f);

            return { name, dataUrl };
          }),
        );

        addPhotos(entries);
        toast.success(`${entries.length} photo(s) added.`);
      } catch {
        toast.error("Failed to process some photos.");
      } finally {
        setProcessing(false);
      }
    },
    [addPhotos],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/jpeg": [".jpg", ".jpeg"] },
    multiple: true,
    onDrop: processFiles,
  });

  const filtered = photos.filter((p) =>
    p.name.includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Images className="size-6 text-primary" />
          Employee Photos
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Upload JPG photos named as the employee (e.g.{" "}
          <code className="bg-muted px-1 rounded text-xs">Jone Doe.jpg</code>).
          Photos are compressed and stored in your browser.
        </p>
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-10 cursor-pointer transition-colors
          ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/40"}`}
      >
        <input {...getInputProps()} />
        <UploadCloud
          className={`size-12 ${isDragActive ? "text-primary" : "text-muted-foreground"}`}
        />
        <div className="text-center">
          <p className="font-semibold">
            {isDragActive ? "Drop photos here" : "Drag & drop photos here"}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            or click to browse · JPG / JPEG only
          </p>
        </div>
        {processing && (
          <p className="text-sm text-primary animate-pulse">
            Compressing photos…
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <Badge variant="secondary" className="text-sm px-3 py-1">
          {photos.length} photo{photos.length !== 1 ? "s" : ""} uploaded
        </Badge>
      </div>

      {photos.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div>
                <CardTitle>Uploaded Photos</CardTitle>
                <CardDescription>
                  Showing {filtered.length} of {photos.length}
                </CardDescription>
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
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-2 top-2"
                  >
                    <X className="size-3.5 text-muted-foreground" />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filtered.map((p) => (
                <div
                  key={p.name}
                  className="group relative rounded-lg border bg-muted/30 p-3 flex flex-col items-center gap-2 hover:border-primary/50 transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.dataUrl}
                    alt={p.name}
                    className="size-14 rounded-full object-cover border-2 border-primary/20"
                  />
                  <p className="text-xs font-medium text-center line-clamp-2 leading-tight capitalize">
                    {p.name}
                  </p>
                  <Button
                    variant="destructive"
                    size="icon-xs"
                    className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removePhoto(p.name)}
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
