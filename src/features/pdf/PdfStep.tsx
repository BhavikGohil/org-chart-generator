"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileDown, Eye, Loader2, CheckCircle2, FileText, Calendar, Building2, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useWizardStore } from "@/src/store/useWizardStore";

export default function PdfStep() {
  const router = useRouter();
  const { companyName, logoDataUrl, employees, photos, reset } = useWizardStore();
  const [generating, setGenerating] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [generated, setGenerated]   = useState(false);
  const [pdfUrl, setPdfUrl]         = useState<string | null>(null);

  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit", month: "long", year: "numeric"
  });

  const managers = employees.filter((e) =>
    employees.some((x) => x.reportsTo === e.name)
  );

  const generate = async () => {
    setGenerating(true);
    setGenerated(false);
    setPdfUrl(null);
    try {
      const res = await fetch("/api/org-chart/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employees, companyName, logoDataUrl, photos }),
      });
      if (!res.ok) throw new Error(await res.text());
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
      setGenerated(true);
      toast.success("PDF generated successfully!");
    } catch (err) {
      toast.error("PDF generation failed. Check the console.");
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const download = () => {
    if (!pdfUrl) return;
    const a = document.createElement("a");
    a.href = pdfUrl;
    a.download = `${companyName.replace(/\s+/g, "_")}_OrgChart.pdf`;
    a.click();
    // After download starts, clear all data and go back to home
    setTimeout(() => {
      URL.revokeObjectURL(pdfUrl);
      reset();
      toast.success("Download started — all data cleared.");
      router.push("/");
    }, 500);
  };

  const openPreview = async () => {
    setPreviewing(true);
    try {
      const res = await fetch("/api/org-chart/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employees, companyName, logoDataUrl, photos }),
      });
      const html = await res.text();
      const blob = new Blob([html], { type: "text/html" });
      const url  = URL.createObjectURL(blob);
      const win  = window.open(url, "_blank");
      if (!win) toast.warning("Pop-up blocked — please allow pop-ups.");
      else setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      toast.error("Preview failed.");
    } finally {
      setPreviewing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FileDown className="size-6 text-primary" />
          Generate PDF
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Generate and download the final multi-page organization chart PDF.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <Building2 className="size-7 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Company</p>
              <p className="font-semibold text-sm truncate">{companyName}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <Users className="size-7 text-blue-600 shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Employees</p>
              <p className="font-semibold text-sm">{employees.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <FileText className="size-7 text-purple-600 shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">PDF Pages</p>
              <p className="font-semibold text-sm">{managers.length + 1}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <Calendar className="size-7 text-green-600 shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Generated On</p>
              <p className="font-semibold text-sm">{today}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* PDF specs */}
      <Card>
        <CardHeader>
          <CardTitle>PDF Specifications</CardTitle>
          <CardDescription>Settings applied to the exported document.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-sm">
          {[
            ["Format",       "A4 Landscape"],
            ["Orientation",  "Landscape"],
            ["Pages",        `${managers.length + 1} (1 overview + ${managers.length} dept.)`],
            ["Branding",     "Company logo + name"],
            ["Photos",       "Employee photos included"],
            ["Page Numbers", "✓ Included"],
            ["Footer",       "Confidential — Internal Use Only"],
            ["Timestamp",    today],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-xs text-muted-foreground">{k}</p>
              <p className="font-medium">{v}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button
          size="lg"
          onClick={generate}
          disabled={generating || employees.length === 0}
          className="min-w-44"
        >
          {generating ? (
            <><Loader2 className="size-4 animate-spin" /> Generating…</>
          ) : (
            <><FileDown className="size-4" /> Generate PDF</>
          )}
        </Button>

        {generated && (
          <>
            <Button size="lg" variant="outline" onClick={download}>
              <FileDown className="size-4" />
              Download PDF
            </Button>
            <Button size="lg" variant="outline" onClick={openPreview} disabled={previewing}>
              <Eye className="size-4" />
              {previewing ? "Opening…" : "Open Preview"}
            </Button>
          </>
        )}
      </div>

      {/* Success state */}
      {generated && (
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
          <CardContent className="flex items-center gap-3 py-4">
            <CheckCircle2 className="size-8 text-green-600 shrink-0" />
            <div>
              <p className="font-semibold text-green-800 dark:text-green-300">PDF is ready!</p>
              <p className="text-sm text-green-700 dark:text-green-400">
                Click <strong>Download PDF</strong> to save, or <strong>Open Preview</strong> to view in a new tab.
              </p>
            </div>
            <Badge variant="success" className="ml-auto">
              {managers.length + 1} pages
            </Badge>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
