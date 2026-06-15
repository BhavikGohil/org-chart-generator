import Link from "next/link";
import {
  Building2, Images, FileSpreadsheet, Eye, FileDown, ArrowRight,
  CheckCircle2, BarChart3, Users, Camera, Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const FEATURES = [
  { icon: Building2,      title: "Company Branding",   desc: "Upload your logo and set company name — shown on every PDF page." },
  { icon: Images,         title: "Employee Photos",     desc: "Bulk upload JPG photos. Drag-and-drop, search, and replace instantly." },
  { icon: FileSpreadsheet,title: "Excel Data",          desc: "Import employee hierarchy from .xlsx / .xls. Validates required columns." },
  { icon: Eye,            title: "Live Preview",        desc: "Interactive org chart + paginated PDF preview before exporting." },
  { icon: BarChart3,      title: "Photo Coverage Stats",desc: "Instantly see who's missing a photo and upload them in preview." },
  { icon: FileDown,       title: "Multi-Page PDF",      desc: "A4 landscape PDF — one overview page + one per manager level." },
] as const;

const STEPS = [
  {
    num: "01", icon: Building2, title: "Company Information",
    desc: "Enter company name and upload your official PNG logo. Stored and reused on every PDF page.",
  },
  {
    num: "02", icon: Images, title: "Employee Photos",
    desc: "Upload multiple JPG photos named after employees. Drag-and-drop, search by name, delete or replace any photo.",
  },
  {
    num: "03", icon: FileSpreadsheet, title: "Upload Excel File",
    desc: "Import your hierarchy data. Required columns: No, Name, Reporting Name, Designation. Previews first 20 rows.",
  },
  {
    num: "04", icon: Eye, title: "Preview & Review",
    desc: "Review company info, stats, missing photos, the interactive ReactFlow chart, and a full PDF page preview.",
  },
  {
    num: "05", icon: FileDown, title: "Generate PDF",
    desc: "One click to generate a high-resolution multi-page PDF. Download or open in browser instantly.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-background border-b">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <Badge variant="outline" className="mb-4 px-3 py-1 text-xs font-medium">
            Enterprise Grade · A4 Landscape · Multi-Page PDF
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Organization Chart<br className="hidden sm:block" /> Generator
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto">
            Generate enterprise organization charts from Excel and export professional
            multi-page PDF reports — in minutes, not hours.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="gap-2 px-8 text-base h-12" asChild>
              <Link href="/wizard">
                Start Organization Chart Creation
                <ArrowRight className="size-5" />
              </Link>
            </Button>
          </div>

          {/* Quick stats */}
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { icon: Users,  label: "Employees", val: "Any scale" },
              { icon: Layers, label: "PDF Pages",  val: "Auto-paged" },
              { icon: Camera, label: "Photos",     val: "Bulk upload" },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon className="size-6 text-primary" />
                <p className="font-bold text-sm">{val}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">Everything You Need</h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Six core features built for enterprise org chart generation.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{desc}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* ── Step-by-Step ── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">How It Works</h2>
          <p className="text-muted-foreground mt-2 text-sm">Five simple steps from upload to PDF.</p>
        </div>
        <div className="space-y-4">
          {STEPS.map(({ num, icon: Icon, title, desc }) => (
            <div key={num} className="flex items-start gap-5 rounded-xl border bg-card p-5 hover:border-primary/30 transition-colors">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <span className="text-lg font-black text-primary">{num}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Icon className="size-4 text-primary shrink-0" />
                  <h3 className="font-semibold">{title}</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
              <CheckCircle2 className="size-5 text-muted-foreground/40 shrink-0 mt-0.5" />
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t bg-primary/5 py-16 text-center px-6">
        <h2 className="text-2xl font-bold">Ready to get started?</h2>
        <p className="mt-2 text-muted-foreground text-sm mb-8">
          Build your organization chart in under 5 minutes.
        </p>
        <Button size="lg" className="gap-2 px-10 text-base h-12" asChild>
          <Link href="/wizard">
            Start Organization Chart Creation
            <ArrowRight className="size-5" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
