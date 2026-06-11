"use client";

import {
  Background,
  Controls,
  EdgeTypes,
  MiniMap,
  NodeTypes,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";

import ChartToolbar from "./ChartToolbar";
import EmployeeNode from "./EmployeeNode";
import OrgChartEdge from "./OrgChartEdge";
import SearchHighlighter from "./SearchHighlighter";

const nodeTypes: NodeTypes = { employeeNode: EmployeeNode };
const edgeTypes: EdgeTypes = { orgChart: OrgChartEdge };

interface Props {
  nodes: Node[];
  edges: Edge[];
  searchTerm: string;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  onExportPdf: () => void;
}

function OrgChartContent({
  nodes,
  edges,
  searchTerm,
  onExpandAll,
  onCollapseAll,
  onExportPdf,
}: Props) {
  const reactFlow = useReactFlow();

  const handleFitView = () => reactFlow.fitView({ duration: 800 });
  const handleResetZoom = () => reactFlow.setViewport({ x: 0, y: 0, zoom: 1 });

  return (
    <div id="org-chart-container" style={{ background: "#fff", padding: 20 }}>
      <ChartToolbar
        onFitView={handleFitView}
        onResetZoom={handleResetZoom}
        onExportPdf={onExportPdf}
        onExpandAll={onExpandAll}
        onCollapseAll={onCollapseAll}
      />
      <div className="h-[800px] border rounded">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
        >
          <SearchHighlighter searchTerm={searchTerm} />
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function OrgChart(props: Props) {
  return (
    <ReactFlowProvider>
      <OrgChartContent {...props} />
    </ReactFlowProvider>
  );
}
