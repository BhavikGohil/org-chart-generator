"use client";

import { useState, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import {
  Eye,
  Users,
  Camera,
  AlertTriangle,
  Building2,
  Upload,
  Search,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import { useWizardStore, getMissingPhotos } from "@/src/store/useWizardStore";
import OrgChart from "@/src/components/org-chart/OrgChart";
import { buildHierarchy } from "@/src/lib/hierarchy/buildHierarchy";
import { getLayoutedElements } from "@/src/lib/hierarchy/layout";
import { treeToFlow } from "@/src/lib/hierarchy/treeToFlow";
import { getManagerIds } from "@/src/lib/hierarchy/getManagerIds";
import { compressImage } from "@/src/utils/compressImage";
import type { Employee } from "@/src/types/employee";
import type { PhotoEntry } from "@/src/store/useWizardStore";
import { normalizeName } from "@/src/utils/normalizeName";

// ─── Stats card ───────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  color = "text-primary",
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 py-4">
        <Icon className={`size-8 shrink-0 ${color}`} />
        <div>
          <p className="text-2xl font-bold leading-none">{value}</p>
          <p className="text-xs text-muted-foreground mt-1">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Missing photos section ───────────────────────────────────────────────────
function MissingPhotosSection({ missing }: { missing: Employee[] }) {
  const { addPhotos } = useWizardStore();
  const [uploading, setUploading] = useState<string | null>(null);

  const uploadForEmployee = async (emp: Employee, file: File) => {
    setUploading(emp.name);
    try {
      const dataUrl = await compressImage(file);
      const name = normalizeName(emp.name);
      addPhotos([{ name, dataUrl }]);
      toast.success(`Photo added for ${emp.name}.`);
    } catch {
      toast.error("Upload failed.");
    } finally {
      setUploading(null);
    }
  };

  const DropRow = ({ emp }: { emp: Employee }) => {
    const { getInputProps, getRootProps } = useDropzone({
      accept: { "image/jpeg": [".jpg", ".jpeg"] },
      multiple: false,
      onDrop: ([f]) => f && uploadForEmployee(emp, f),
    });
    return (
      <div className="flex items-center gap-3 py-2.5 border-b last:border-0">
        <div className="size-9 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
          {emp.name
            .split(" ")
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase())
            .join("")}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{emp.name}</p>
          <p className="text-xs text-muted-foreground truncate">{emp.title}</p>
        </div>
        <div {...getRootProps()}>
          <input {...getInputProps()} />
          <Button size="sm" variant="outline" disabled={uploading === emp.name}>
            <Upload className="size-3.5 mr-1" />
            {uploading === emp.name ? "Adding…" : "Upload"}
          </Button>
        </div>
      </div>
    );
  };

  if (missing.length === 0) {
    return (
      <Card className="border-green-200 bg-green-50 dark:bg-green-950/30">
        <CardContent className="flex items-center gap-3 py-4">
          <Camera className="size-6 text-green-600" />
          <p className="font-medium text-green-800 dark:text-green-300">
            All employees have photos!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-yellow-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
          <AlertTriangle className="size-5" />
          Missing Photos ({missing.length})
        </CardTitle>
        <CardDescription>
          Upload a photo for each employee below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {missing.map((emp) => (
          <DropRow key={emp.uniqueId} emp={emp} />
        ))}
      </CardContent>
    </Card>
  );
}

// ─── Employee table ───────────────────────────────────────────────────────────
const PAGE_SIZE = 10;
function EmployeeTable({ employees }: { employees: Employee[] }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      employees.filter(
        (e) =>
          e.name.toLowerCase().includes(search.toLowerCase()) ||
          e.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [employees, search],
  );

  const total = Math.ceil(filtered.length / PAGE_SIZE);
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Employee Table</CardTitle>
            <CardDescription>
              {filtered.length} of {employees.length} employees
            </CardDescription>
          </div>
          <div className="relative w-56">
            <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
            <Input
              placeholder="Search…"
              className="pl-8 h-8 text-sm"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                #
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                Name
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                Designation
              </th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                Reports To
              </th>
            </tr>
          </thead>
          <tbody>
            {slice.map((emp, i) => (
              <tr
                key={emp.uniqueId}
                className="border-b last:border-0 hover:bg-muted/30"
              >
                <td className="px-4 py-2 text-muted-foreground">
                  {(page - 1) * PAGE_SIZE + i + 1}
                </td>
                <td className="px-4 py-2 font-medium">{emp.name}</td>
                <td className="px-4 py-2 text-muted-foreground">{emp.title}</td>
                <td className="px-4 py-2 text-muted-foreground">
                  {emp.reportsTo || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {total > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t">
            <span className="text-xs text-muted-foreground">
              Page {page} of {total}
            </span>
            <div className="flex gap-2">
              <Button
                size="icon-sm"
                variant="outline"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
              >
                <ChevronLeft className="size-3.5" />
              </Button>
              <Button
                size="icon-sm"
                variant="outline"
                onClick={() => setPage((p) => p + 1)}
                disabled={page === total}
              >
                <ChevronRight className="size-3.5" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── PDF Preview ──────────────────────────────────────────────────────────────
function PdfPreviewSection({
  employees,
  companyName,
  logoDataUrl,
  photos,
}: {
  employees: Employee[];
  companyName: string;
  logoDataUrl: string;
  photos: PhotoEntry[];
}) {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [zoom, setZoom] = useState(100);

  const loadPreview = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/org-chart/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employees, companyName, logoDataUrl, photos }),
      });
      if (!res.ok) throw new Error(await res.text());
      const html = await res.text();
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      setIframeSrc((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
    } catch {
      toast.error("Preview generation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>PDF Preview</CardTitle>
            <CardDescription>
              See all pages as they will appear in the final PDF.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setZoom((z) => Math.max(50, z - 25))}
            >
              <ZoomOut className="size-3.5" />
            </Button>
            <span className="text-xs w-10 text-center font-medium">
              {zoom}%
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setZoom((z) => Math.min(150, z + 25))}
            >
              <ZoomIn className="size-3.5" />
            </Button>
            <Button size="sm" onClick={loadPreview} disabled={loading}>
              <Eye className="size-3.5 mr-1" />
              {loading ? "Loading…" : iframeSrc ? "Refresh" : "Load Preview"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {iframeSrc ? (
          <div className="rounded-lg overflow-hidden border bg-muted/30">
            <iframe
              src={iframeSrc}
              className="w-full"
              style={{
                height: `${Math.round(zoom * 7)}px`,
                transform: `scale(${zoom / 100})`,
                transformOrigin: "top left",
                width: `${100 / (zoom / 100)}%`,
              }}
              title="PDF Preview"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
            <Eye className="size-12 opacity-30" />
            <p className="text-sm">
              Click &quot;Load Preview&quot; to render the chart
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function PreviewStep() {
  const { companyName, logoDataUrl, employees, photos } = useWizardStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsedNodes, setCollapsedNodes] = useState<string[]>([]);

  const missing = useMemo(
    () => getMissingPhotos(employees, photos),
    [employees, photos],
  );
  const hierarchy = useMemo(() => buildHierarchy(employees), [employees]);

  const handleToggle = (id: string) =>
    setCollapsedNodes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const { nodes, edges } = useMemo(() => {
    const flow = treeToFlow(
      hierarchy,
      searchTerm,
      collapsedNodes,
      handleToggle,
      photos,
    );
    return getLayoutedElements(flow.nodes, flow.edges);
  }, [hierarchy, searchTerm, collapsedNodes, photos]);

  const managers = useMemo(
    () =>
      employees.filter((e) => employees.some((x) => x.reportsTo === e.name)),
    [employees],
  );
  const depts = new Set(employees.map((e) => e.department).filter(Boolean))
    .size;
  const coverage = employees.length
    ? Math.round(((employees.length - missing.length) / employees.length) * 100)
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Eye className="size-6 text-primary" />
          Preview
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Review all data before generating the final PDF.
        </p>
      </div>

      {/* Company info */}
      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-6">
          {logoDataUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoDataUrl}
              alt="logo"
              className="h-14 object-contain rounded"
            />
          )}
          <div>
            <p className="text-xs text-muted-foreground">Company Name</p>
            <p className="text-xl font-bold">{companyName}</p>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        <StatCard
          icon={Users}
          label="Total Employees"
          value={employees.length}
        />
        <StatCard
          icon={Camera}
          label="With Photo"
          value={employees.length - missing.length}
          color="text-green-600"
        />
        <StatCard
          icon={AlertTriangle}
          label="Missing Photos"
          value={missing.length}
          color="text-yellow-600"
        />
        <StatCard
          icon={Camera}
          label="Photo Coverage"
          value={`${coverage}%`}
          color="text-blue-600"
        />
        <StatCard
          icon={Building2}
          label="Departments"
          value={depts}
          color="text-purple-600"
        />
        <StatCard
          icon={Users}
          label="Managers"
          value={managers.length}
          color="text-orange-600"
        />
      </div>

      <Separator />
      <MissingPhotosSection missing={missing} />

      <Separator />
      <EmployeeTable employees={employees} />

      <Separator />
      <Card>
        <CardHeader>
          <CardTitle>Organization Chart</CardTitle>
          <CardDescription>
            Interactive preview — click nodes to expand/collapse.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="p-4">
            <div className="relative mb-3">
              <Search className="absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
              <Input
                placeholder="Search employee…"
                className="pl-8 max-w-xs h-8 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <OrgChart
            nodes={nodes}
            edges={edges}
            searchTerm={searchTerm}
            onExpandAll={() => setCollapsedNodes([])}
            onCollapseAll={() => setCollapsedNodes(getManagerIds(hierarchy))}
            onExportPdf={() => {}}
          />
        </CardContent>
      </Card>

      <Separator />
      <PdfPreviewSection
        employees={employees}
        companyName={companyName}
        logoDataUrl={logoDataUrl}
        photos={photos}
      />
    </div>
  );
}
