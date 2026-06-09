"use client";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  type Node,
  type Edge,
  type NodeTypes,
} from "reactflow";

import "reactflow/dist/style.css";

import EmployeeNode from "./EmployeeNode";

const nodeTypes: NodeTypes = {
  employeeNode: EmployeeNode,
};

interface Props {
  nodes: Node[];
  edges: Edge[];
}

function OrgChartContent({
  nodes,
  edges,
}: Props) {
  return (
    <div className="h-[800px] border rounded">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export default function OrgChart(
  props: Props
) {
  return (
    <ReactFlowProvider>
      <OrgChartContent {...props} />
    </ReactFlowProvider>
  );
}