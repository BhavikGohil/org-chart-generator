"use client";

import {
  Handle,
  Position,
  NodeProps,
} from "reactflow";

import { EmployeeNodeData } from "@/src/types/employee";

import { departmentColors } from "@/src/lib/departmentColors";

export default function EmployeeNode({
  data,
}: NodeProps<EmployeeNodeData>) {
  const colorClass =
    departmentColors[
      data.department ?? ""
    ] ??
    "border-slate-300 bg-white";

  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
      />

      <div
        className={`
          w-[260px] h-[130px]
          rounded-md border-2 text-center
          transition-all duration-300 overflow-hidden
          ${colorClass}
          ${data.isSelected ? "ring-4 ring-blue-400 shadow-xl" : "shadow"}
        `}
      >
        <div className="px-4 py-3 h-full flex flex-col items-center">
          <div className="font-semibold text-slate-900 line-clamp-2 leading-tight">
            {data.name}
          </div>

          <div className="mt-1 text-sm text-slate-700 line-clamp-2 leading-tight">
            {data.title}
          </div>

          {data.department && (
            <div className="mt-1 text-xs font-medium uppercase tracking-wide truncate w-full">
              {data.department}
            </div>
          )}

          {data.hasChildren && (
            <button
              className="mt-auto rounded border px-2 py-0.5 text-xs font-medium hover:bg-white"
              onClick={() => data.onToggle?.(data.id)}
            >
              {data.collapsed ? "+" : "−"}
            </button>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
      />
    </>
  );
}