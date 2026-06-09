"use client";

import { parseExcel } from "@/src/lib/excel/parseExcel";
import { Employee } from "@/src/types/employee";
import { useState } from "react";


interface Props {
  onDataLoaded: (
    employees: Employee[]
  ) => void;
}

export default function ExcelUploader({
  onDataLoaded,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) return;

    setLoading(true);

    try {
      const employees =
        await parseExcel(file);

      onDataLoaded(employees);
    } catch (error) {
      console.error(error);

      alert(
        "Failed to parse Excel file."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6">
      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileChange}
      />

      {loading && (
        <p className="mt-2">
          Reading Excel...
        </p>
      )}
    </div>
  );
}