import { Employee, ExcelEmployeeRow } from "@/src/types/employee";
import * as XLSX from "xlsx";

export const parseExcel = (file: File): Promise<Employee[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = event.target?.result;

        const workbook = XLSX.read(data, {
          type: "binary",
        });

        const sheetName = workbook.SheetNames[0];

        const worksheet = workbook.Sheets[sheetName];

        const jsonData = XLSX.utils.sheet_to_json<ExcelEmployeeRow>(worksheet);

        const employees: Employee[] = jsonData.map((row, index) => ({
          uniqueId: String(row.Unique_ID ?? index + 1),

          name: row.Name ?? "",

          reportsTo: row.Reports_To ?? "",

          title: row.Title ?? "",

          masterShape: row.Master_Shape ?? "",
          level: Number(row.Level ?? 0),
          department: String(row.Department ?? ""),
        }));

        console.log(jsonData[0]);

        resolve(employees);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = reject;

    reader.readAsBinaryString(file);
  });
};
