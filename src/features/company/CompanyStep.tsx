"use client";

import { useRef, useState } from "react";
import { Building2, Upload, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useWizardStore } from "@/src/store/useWizardStore";

export default function CompanyStep() {
  const { companyName, logoDataUrl, setCompanyName, setLogoDataUrl } = useWizardStore();
  const [nameVal, setNameVal] = useState(companyName);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".png")) {
      toast.error("Only PNG files are allowed for the logo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setLogoDataUrl(dataUrl);
      toast.success("Logo uploaded.");
    };
    reader.readAsDataURL(file);
  };

  const handleNameChange = (value: string) => {
    setNameVal(value);
    setCompanyName(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="size-6 text-primary" />
          Company Information
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Enter your company name and upload the official logo.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Company Name */}
        <Card>
          <CardHeader>
            <CardTitle>Company Name</CardTitle>
            <CardDescription>Appears in every PDF page header.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Label htmlFor="company-name">Name *</Label>
            <Input
              id="company-name"
              placeholder="e.g. Information Technologies"
              value={nameVal}
              onChange={(e) => handleNameChange(e.target.value)}
            />
            {nameVal && (
              <p className="flex items-center gap-1 text-xs text-green-600">
                <CheckCircle2 className="size-3.5" /> Looks good
              </p>
            )}
          </CardContent>
        </Card>

        {/* Logo Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Company Logo</CardTitle>
            <CardDescription>PNG only · Max 2 MB · Stored in browser</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="flex h-28 items-center justify-center rounded-lg border-2 border-dashed bg-muted/40 cursor-pointer hover:bg-muted/60 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              {logoDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoDataUrl} alt="Logo preview" className="max-h-20 max-w-full object-contain" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Upload className="size-8" />
                  <span className="text-xs">Click to upload PNG</span>
                </div>
              )}
            </div>
            <input ref={fileRef} type="file" accept=".png" className="hidden" onChange={handleLogoChange} />
            <Button variant="outline" className="w-full" onClick={() => fileRef.current?.click()}>
              <Upload className="size-4" />
              {logoDataUrl ? "Replace Logo" : "Upload Logo"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {nameVal && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex items-center gap-4 py-4">
            {logoDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoDataUrl} alt="logo" className="h-12 object-contain rounded" />
            )}
            <div>
              <p className="text-xs text-muted-foreground">Company</p>
              <p className="font-bold text-lg">{nameVal}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
