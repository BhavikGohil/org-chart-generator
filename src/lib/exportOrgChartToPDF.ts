import { Employee } from "@/src/types/employee";

export const exportOrgChartToPDF = async (
  employees: Employee[],
  companyName = "Vedlogic Technologies",
): Promise<void> => {
  const response = await fetch("/api/org-chart/export", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employees, companyName }),
  });

  if (!response.ok) {
    const msg = await response.text();
    throw new Error(`PDF generation failed: ${msg}`);
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "org-chart.pdf";
  a.click();
  URL.revokeObjectURL(url);
};
