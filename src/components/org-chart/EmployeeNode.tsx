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
          w-[260px]
          rounded-md
          border-2
          text-center
          transition-all
          duration-300
          ${colorClass}
          ${
            data.isSelected
              ? "ring-4 ring-blue-400 shadow-xl"
              : "shadow"
          }
        `}
      >
        <div className="px-4 py-3">
          <div className="font-semibold text-slate-900">
            {data.name}
          </div>

          <div className="mt-1 text-sm text-slate-700">
            {data.title}
          </div>

          {data.department && (
            <div className="mt-2 text-xs font-medium uppercase tracking-wide">
              {data.department}
            </div>
          )}

          {data.hasChildren && (
            <button
              className="
                mt-3
                rounded
                border
                px-2
                py-1
                text-xs
                font-medium
                hover:bg-white
              "
              onClick={() =>
                data.onToggle?.(
                  data.id,
                )
              }
            >
              {data.collapsed
                ? "+"
                : "-"}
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