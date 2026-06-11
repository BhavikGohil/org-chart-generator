"use client";

import { BaseEdge, EdgeProps } from "reactflow";

export default function OrgChartEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
}: EdgeProps) {
  const midY = sourceY + (targetY - sourceY) / 2;

  const path = `
    M ${sourceX} ${sourceY}
    L ${sourceX} ${midY}
    L ${targetX} ${midY}
    L ${targetX} ${targetY}
  `;

  return (
    <BaseEdge
      id={id}
      path={path}
      style={{
        strokeWidth: 2,
        stroke: "#64748b",
      }}
    />
  );
}
