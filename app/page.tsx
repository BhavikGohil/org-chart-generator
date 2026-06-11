"use client";

import DepartmentLegend from "@/src/components/org-chart/DepartmentLegend";
import OrgChart from "@/src/components/org-chart/OrgChart";
import OrgChartHeader from "@/src/components/org-chart/OrgChartHeader";
import SearchEmployee from "@/src/components/org-chart/SearchEmployee";
import ExcelUploader from "@/src/components/upload/ExcelUploader";
import { buildHierarchy } from "@/src/lib/hierarchy/buildHierarchy";
import { getManagerIds } from "@/src/lib/hierarchy/getManagerIds";
import { getLayoutedElements } from "@/src/lib/hierarchy/layout";
import { treeToFlow } from "@/src/lib/hierarchy/treeToFlow";
import { exportOrgChartToPDF } from "@/src/lib/exportOrgChartToPDF";
import { Employee } from "@/src/types/employee";
import { useMemo, useState } from "react";

export default function HomePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [collapsedNodes, setCollapsedNodes] = useState<string[]>([]);
  const [exporting, setExporting] = useState(false);
  const [previewing, setPreviewing] = useState(false);

  const handleToggleNode = (nodeId: string) => {
    setCollapsedNodes((prev) =>
      prev.includes(nodeId) ? prev.filter((id) => id !== nodeId) : [...prev, nodeId],
    );
  };

  const hierarchy = useMemo(() => buildHierarchy(employees), [employees]);

  const { nodes, edges } = useMemo(() => {
    const flow = treeToFlow(hierarchy, searchTerm, collapsedNodes, handleToggleNode);
    return getLayoutedElements(flow.nodes, flow.edges);
  }, [hierarchy, searchTerm, collapsedNodes]);

  const handleExpandAll = () => setCollapsedNodes([]);
  const handleCollapseAll = () => setCollapsedNodes(getManagerIds(hierarchy));

  const handleExportPdf = async () => {
    setExporting(true);
    try {
      await exportOrgChartToPDF(employees, "Vedlogic Technologies");
    } catch (err) {
      console.error(err);
      alert("PDF export failed. Check the console for details.");
    } finally {
      setExporting(false);
    }
  };

  const handlePreview = async () => {
    setPreviewing(true);
    try {
      const res = await fetch("/api/org-chart/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employees, companyName: "Vedlogic Technologies" }),
      });
      if (!res.ok) throw new Error(await res.text());
      const html = await res.text();
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const win = window.open(url, "_blank");
      if (!win) { URL.revokeObjectURL(url); alert("Pop-up blocked. Please allow pop-ups and try again."); return; }
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      console.error(err);
      alert("Preview failed. Check the console for details.");
    } finally {
      setPreviewing(false);
    }
  };

  const departmentCount = new Set(
    employees.map((e) => e.department).filter(Boolean),
  ).size;

  return (
    <main className="container mx-auto p-8">
      <h1 className="mb-6 text-4xl font-bold">Organization Chart Generator</h1>

      <ExcelUploader onDataLoaded={setEmployees} />

      {employees.length > 0 && (
        <>
          <h2 className="mb-4 text-2xl font-semibold">Employee Preview</h2>
          <div className="overflow-auto border rounded">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Reports To</th>
                  <th className="p-3 text-left">Title</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, i) => (
                  <tr key={emp.uniqueId || i} className="border-b">
                    <td className="p-3">{emp.name}</td>
                    <td className="p-3">{emp.reportsTo}</td>
                    <td className="p-3">{emp.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {employees.length > 0 && (
        <>
          <OrgChartHeader
            companyName="Vedlogic Technologies"
            logoUrl="/logo.png"
            employeeCount={employees.length}
            departmentCount={departmentCount}
          />
          <SearchEmployee value={searchTerm} onChange={setSearchTerm} />
          <DepartmentLegend />
          <div className="mb-4 flex gap-3">
            <button
              onClick={handlePreview}
              disabled={previewing}
              className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {previewing ? "Loading preview…" : "Preview Chart"}
            </button>
          </div>
          {exporting && (
            <div className="mb-4 rounded bg-purple-100 px-4 py-2 text-purple-800">
              Generating PDF, please wait…
            </div>
          )}
          <OrgChart
            nodes={nodes}
            edges={edges}
            searchTerm={searchTerm}
            onExpandAll={handleExpandAll}
            onCollapseAll={handleCollapseAll}
            onExportPdf={handleExportPdf}
          />
        </>
      )}
    </main>
  );
}
