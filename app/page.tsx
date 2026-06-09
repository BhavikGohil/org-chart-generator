"use client";

import OrgChart from "@/src/components/org-chart/OrgChart";
import SearchEmployee from "@/src/components/org-chart/SearchEmployee";
import ExcelUploader from "@/src/components/upload/ExcelUploader";
import { buildHierarchy } from "@/src/lib/hierarchy/buildHierarchy";
import { getLayoutedElements } from "@/src/lib/hierarchy/layout";
import { treeToFlow } from "@/src/lib/hierarchy/treeToFlow";
import { Employee } from "@/src/types/employee";
import { useMemo, useState } from "react";

export default function HomePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { nodes, edges } = useMemo(() => {
    const hierarchy = buildHierarchy(employees);

    const flow = treeToFlow(hierarchy, searchTerm);

    return getLayoutedElements(flow.nodes, flow.edges);
  }, [employees, searchTerm]);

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
                {employees.map((employee, index) => (
                  <tr key={employee.uniqueId || index} className="border-b">
                    <td className="p-3">{employee.name}</td>

                    <td className="p-3">{employee.reportsTo}</td>

                    <td className="p-3">{employee.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {employees.length > 0 && (
        <>
          <SearchEmployee value={searchTerm} onChange={setSearchTerm} />

          <OrgChart nodes={nodes} edges={edges} />
        </>
      )}
    </main>
  );
}
