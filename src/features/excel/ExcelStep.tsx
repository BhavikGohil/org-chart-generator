"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  FileSpreadsheet,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useWizardStore } from "@/src/store/useWizardStore";
import { parseExcel } from "@/src/lib/excel/parseExcel";
import type { Employee } from "@/src/types/employee";

const REQUIRED_COLUMNS = ["Name", "Reporting Name", "Designation"];

function detectColumns(employees: Employee[]): string[] {
  const issues: string[] = [];
  if (employees.length === 0) return ["No data rows found"];
  if (employees.some((e) => !e.name))
    issues.push("Name column missing or empty");
  if (employees.every((e) => !e.title))
    issues.push("Designation column missing");
  return issues;
}

export default function ExcelStep() {
  const { employees, excelFileName, setEmployees } = useWizardStore();
  const [parsing, setParsing] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [preview, setPreview] = useState<Employee[]>(employees.slice(0, 20));

  const processFile = useCallback(
    async (file: File) => {
      setParsing(true);
      setErrors([]);
      try {
        const parsed = await parseExcel(file);
        const issues = detectColumns(parsed);
        if (issues.length > 0) {
          setErrors(issues);
          toast.error("Validation issues found — please check the file.");
          return;
        }
        setEmployees(parsed, file.name);
        setPreview(parsed.slice(0, 20));
        toast.success(`${parsed.length} employees loaded from "${file.name}".`);
      } catch {
        toast.error("Failed to parse Excel file.");
      } finally {
        setParsing(false);
      }
    },
    [setEmployees],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "application/vnd.ms-excel": [".xls"],
      "text/csv": [".csv"],
    },
    multiple: false,
    onDrop: ([file]) => file && processFile(file),
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FileSpreadsheet className="size-6 text-primary" />
          Excel Upload
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Upload the employee hierarchy Excel file. Required columns:&nbsp;
          {REQUIRED_COLUMNS.map((c, i) => (
            <span key={c}>
              <code className="bg-muted px-1 rounded text-xs">{c}</code>
              {i < REQUIRED_COLUMNS.length - 1 && ", "}
            </span>
          ))}
        </p>
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-12 cursor-pointer transition-colors
          ${isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/40"}`}
      >
        <input {...getInputProps()} />
        <UploadCloud
          className={`size-14 ${isDragActive ? "text-primary" : "text-muted-foreground"}`}
        />
        <div className="text-center">
          <p className="font-semibold text-lg">
            {isDragActive
              ? "Drop the file here"
              : "Drag & drop Excel file here"}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            or click to browse · .xlsx / .xls / .csv
          </p>
        </div>
        {parsing && (
          <p className="text-sm text-primary animate-pulse">Parsing file…</p>
        )}
      </div>

      {/* Validation errors */}
      {errors.length > 0 && (
        <Card className="border-destructive/40 bg-destructive/5">
          <CardContent className="pt-4 space-y-2">
            {errors.map((e) => (
              <div
                key={e}
                className="flex items-center gap-2 text-sm text-destructive"
              >
                <AlertCircle className="size-4 shrink-0" />
                {e}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Success + stats */}
      {employees.length > 0 && (
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
          <CardContent className="flex items-center gap-4 py-4">
            <CheckCircle2 className="size-8 text-green-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-green-800 dark:text-green-300 truncate">
                {excelFileName}
              </p>
              <p className="text-sm text-green-700 dark:text-green-400">
                Loaded successfully
              </p>
            </div>
            <Badge variant="success" className="text-sm px-3 py-1 shrink-0">
              <Users className="size-3.5 mr-1" />
              {employees.length} employees
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* Preview table */}
      {preview.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Data Preview</CardTitle>
            <CardDescription>
              Showing first {preview.length} of {employees.length} rows
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground w-12">
                      #
                    </th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                      Name
                    </th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                      Reporting Name
                    </th>
                    <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">
                      Designation
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((emp, i) => (
                    <tr
                      key={emp.uniqueId || i}
                      className="border-b last:border-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-2 text-muted-foreground">
                        {i + 1}
                      </td>
                      <td className="px-4 py-2 font-medium">{emp.name}</td>
                      <td className="px-4 py-2 text-muted-foreground">
                        {emp.reportsTo || "—"}
                      </td>
                      <td className="px-4 py-2 text-muted-foreground">
                        {emp.title}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
