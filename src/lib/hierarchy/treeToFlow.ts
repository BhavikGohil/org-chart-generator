import { EmployeeNodeData, EmployeeTreeNode } from "@/src/types/employee";

import type { Edge, Node } from "reactflow";

export const treeToFlow = (
  roots: EmployeeTreeNode[],
  searchTerm = "",
  collapsedNodes: string[] = [],
  onToggle?: (nodeId: string) => void,
) => {
  const nodes: Node<EmployeeNodeData>[] = [];

  const edges: Edge[] = [];

  const traverse = (
    node: EmployeeTreeNode,
    level: number,
    parentId?: string,
  ) => {
    nodes.push({
      id: String(node.id),

      type: "employeeNode",

      position: {
        x: 0,
        y: 0,
      },

      data: {
        id: node.id,

        name: node.name,

        title: node.title,

        department: node.department,

        isSelected:
          searchTerm.length > 0 &&
          node.name.toLowerCase().includes(searchTerm.toLowerCase()),

        hasChildren: node.children.length > 0,

        collapsed: collapsedNodes.includes(node.id),

        onToggle,
      },
    });

    if (parentId) {
      edges.push({
        id: `${parentId}-${node.id}`,

        source: String(parentId),

        target: String(node.id),

        type: "orgChart",
      });
    }

    if (!collapsedNodes.includes(node.id)) {
      node.children.forEach((child) => traverse(child, level + 1, node.id));
    }
  };

  roots.forEach((root) => traverse(root, 0));

  return {
    nodes,
    edges,
  };
};
