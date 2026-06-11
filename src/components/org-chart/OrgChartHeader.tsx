"use client";

import Image from "next/image";

interface Props {
  companyName: string;
  logoUrl?: string;
  employeeCount?: number;
  departmentCount?: number;
}

export default function OrgChartHeader({
  companyName,
  logoUrl = "/logo.png",
  employeeCount,
  departmentCount,
}: Props) {
  const today = new Date().toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  );

  return (
    <div className="mb-6 rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex w-32 justify-start">
          <Image
            src={logoUrl}
            alt={companyName}
            width={120}
            height={40}
            style={{ width: "auto", height: 40 }}
            className="object-contain"
            priority
          />
        </div>

        {/* Company Info */}
        <div className="flex-1 text-center">
          <h1 className="text-3xl font-bold tracking-wide text-slate-900">
            {companyName}
          </h1>

          <h2 className="mt-2 text-lg font-medium text-slate-600">
            Organization Chart
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Last Updated: {today}
          </p>

          {(employeeCount !== undefined ||
            departmentCount !== undefined) && (
            <div className="mt-4 flex justify-center gap-6 text-sm text-slate-600">
              {employeeCount !== undefined && (
                <span>
                  <strong>Total Employees:</strong>{" "}
                  {employeeCount}
                </span>
              )}

              {departmentCount !== undefined && (
                <span>
                  <strong>Departments:</strong>{" "}
                  {departmentCount}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right Spacer */}
        <div className="w-32" />
      </div>
    </div>
  );
}