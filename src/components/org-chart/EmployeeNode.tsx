"use client";

import {
  Handle,
  Position,
  NodeProps,
} from "reactflow";

import { EmployeeNodeData } from "@/src/types/employee";

export default function EmployeeNode({
  data,
}: NodeProps<EmployeeNodeData>) {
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
          border
          bg-white
          text-center
          transition-all
          duration-300
          ${
            data.isSelected
              ? "border-blue-600 shadow-xl ring-2 ring-blue-300"
              : "border-slate-400 shadow"
          }
        `}
      >
        <div className="px-4 py-3">
          <div className="font-semibold text-slate-900">
            {data.name}
          </div>

          <div className="mt-1 text-sm text-slate-600">
            {data.title}
          </div>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
      />
    </>
  );
}