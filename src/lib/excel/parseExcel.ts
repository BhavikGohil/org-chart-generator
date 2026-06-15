import { Employee, ExcelEmployeeRow } from "@/src/types/employee";
import * as XLSX from "xlsx";

export const parseExcel = (file: File): Promise<Employee[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = event.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json<ExcelEmployeeRow>(worksheet);

        const employees: Employee[] = jsonData.map((row, index) => ({
          // Support new column names (No / Name / Reporting Name / Designation)
          // and legacy names (Unique_ID / Name / Reports_To / Title) for backward compat
          uniqueId: String(row.No ?? row.Unique_ID ?? index + 1),
          name: String(row.Name ?? "").trim(),
          reportsTo: String(row["Reporting Name"] ?? row.Reports_To ?? "").trim(),
          title: String(row.Designation ?? row.Title ?? "").trim(),
          department: String(row.Department ?? ""),
          masterShape: String(row.Master_Shape ?? ""),
          level: Number(row.Level ?? 0),
        })).filter((e) => e.name !== "");

        resolve(employees);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = reject;
    reader.readAsBinaryString(file);
  });
};
