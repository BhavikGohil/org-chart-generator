"use client";

import Link from "next/link";
import {
  Building2,
  Images,
  FileSpreadsheet,
  Eye,
  FileDown,
  ArrowRight,
  Users,
  Camera,
  Layers,
  ChevronRight,
  Zap,
  BarChart3,
  Clock,
  CheckCircle2,
  FileText,
  Globe2,
  Shield,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useWizardStore } from "@/src/store/useWizardStore";
import AppHeader from "@/src/components/AppHeader";

const STEPS = [
  { num: 1, icon: Building2, title: "Company Info", desc: "Name & logo" },
  { num: 2, icon: Images, title: "Photos", desc: "Employee headshots" },
  {
    num: 3,
    icon: FileSpreadsheet,
    title: "Excel Upload",
    desc: "Hierarchy data",
  },
  { num: 4, icon: Eye, title: "Preview", desc: "Review & approve" },
  { num: 5, icon: FileDown, title: "Export PDF", desc: "Download chart" },
] as const;

const FEATURES = [
  {
    icon: FileText,
    title: "Multi-Page PDF",
    desc: "Auto-paginated A4 landscape — one overview + one per department lead.",
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: Images,
    title: "Bulk Photo Upload",
    desc: "Drag-and-drop multiple JPGs at once. Auto-compressed for fast export.",
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    icon: Globe2,
    title: "Excel Import",
    desc: "Standard .xlsx / .xls / .csv with No, Name, Reporting Name, Designation.",
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    icon: BarChart3,
    title: "Coverage Stats",
    desc: "Instantly see which employees are missing photos before export.",
    color: "text-orange-600",
    bg: "bg-orange-50 dark:bg-orange-950/30",
  },
  {
    icon: Shield,
    title: "Fully Client-Side",
    desc: "No files stored on server. All data stays in your browser session.",
    color: "text-rose-600",
    bg: "bg-rose-50 dark:bg-rose-950/30",
  },
  {
    icon: Zap,
    title: "Fast Generation",
    desc: "Headless Chrome renders a pixel-perfect PDF in seconds on Vercel.",
    color: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/30",
  },
] as const;

const STATS = [
  {
    icon: Users,
    label: "Any team size",
    sub: "Employees",
    color: "text-blue-600",
  },
  {
    icon: Layers,
    label: "Auto-paged",
    sub: "PDF pages",
    color: "text-violet-600",
  },
  {
    icon: Camera,
    label: "Bulk upload",
    sub: "Photos",
    color: "text-emerald-600",
  },
  {
    icon: Clock,
    label: "Under 1 min",
    sub: "To PDF",
    color: "text-orange-600",
  },
] as const;

function InProgressBanner() {
  const { companyName, employees, photos, excelFileName, reset } =
    useWizardStore();

  const completedCount = [
    !!companyName,
    photos.length > 0,
    employees.length > 0,
  ].filter(Boolean).length;
  if (completedCount === 0) return null;

  const progress = Math.round((completedCount / 5) * 100);
  const label = companyName || excelFileName || "Untitled chart";

  return (
    <Card className="border-primary/30 bg-primary/5">
      <CardContent className="flex flex-col sm:flex-row sm:items-center gap-4 py-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="size-4 text-primary shrink-0" />
            <p className="font-semibold text-sm">Resume your chart</p>
            <Badge variant="outline" className="text-xs">
              {completedCount}/5 steps done
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground truncate mb-2">{label}</p>
          <Progress value={progress} className="h-1.5 max-w-xs" />
        </div>
        <div className="flex gap-2 shrink-0">
          <Button size="sm" asChild>
            <Link href="/wizard">
              Continue <ChevronRight className="size-3.5 ml-1" />
            </Link>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={reset}
            title="Discard pending chart"
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <AppHeader />

      <main className="flex-1 mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Welcome</h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Generate professional organization charts from Excel — in minutes.
            </p>
          </div>
          <Button className="gap-2 shrink-0" asChild>
            <Link href="/wizard">
              Start New Chart <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <InProgressBanner />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(({ icon: Icon, label, sub, color }) => (
            <Card key={sub}>
              <CardContent className="flex items-center gap-3 py-4">
                <div className="rounded-lg p-2 bg-muted shrink-0">
                  <Icon className={`size-5 ${color}`} />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-sm leading-tight truncate">
                    {label}
                  </p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator />

        {/* How it works + What you need */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle>How It Works</CardTitle>
              <CardDescription>
                Five steps from data to professional PDF.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {STEPS.map(({ num, icon: Icon, title, desc }) => (
                <div
                  key={num}
                  className="flex items-center gap-4 p-3 rounded-lg border bg-muted/30 hover:bg-muted/60 transition-colors"
                >
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-primary">
                      0{num}
                    </span>
                  </div>
                  <Icon className="size-5 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight">
                      {title}
                    </p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  {num === 5 ? (
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                  ) : (
                    <ChevronRight className="size-4 text-muted-foreground/40 shrink-0" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">What You&apos;ll Need</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  icon: FileSpreadsheet,
                  label: "Excel file (.xlsx / .xls / .csv)",
                  sub: "Columns: No, Name, Reporting Name, Designation",
                  color: "text-emerald-600",
                },
                {
                  icon: Images,
                  label: "Employee photos (JPG)",
                  sub: "Named after each employee, any size",
                  color: "text-violet-600",
                },
                {
                  icon: Building2,
                  label: "Company logo (PNG)",
                  sub: "Appears on every PDF page header",
                  color: "text-blue-600",
                },
              ].map(({ icon: Icon, label, sub, color }) => (
                <div key={label} className="flex gap-3 items-start">
                  <div className="size-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                    <Icon className={`size-4 ${color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-tight">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {sub}
                    </p>
                  </div>
                </div>
              ))}

              <div className="pt-2 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2"
                  asChild
                >
                  <a
                    href="/sample-org-chart.csv"
                    download="sample-org-chart.csv"
                  >
                    <FileDown className="size-4" />
                    Download Sample CSV
                  </a>
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-2">
                  Download the sample, edit employee details and upload.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Features */}
        <div>
          <h2 className="text-lg font-bold mb-4">Features</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
              <Card key={title}>
                <CardContent className="pt-3 pb-3 flex gap-4">
                  <div
                    className={`size-10 rounded-xl ${bg} flex items-center justify-center shrink-0`}
                  >
                    <Icon className={`size-5 ${color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm mb-1">{title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t bg-background">
        <div className="mx-auto px-4 sm:px-6 h-11 flex items-center justify-between text-xs text-muted-foreground">
          <span>OrgChart Generator</span>
          <span>A4 Landscape · Multi-Page PDF · Confidential</span>
        </div>
      </footer>
    </div>
  );
}
