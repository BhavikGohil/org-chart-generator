import { EmployeeTreeNode } from "@/src/types/employee";
import type { Node, Edge } from "reactflow";

export const treeToFlow = (
  roots: EmployeeTreeNode[],
  searchTerm = "",
) => {
  const nodes: Node[] = [];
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
        name: node.name,
        title: node.title,

        isSelected:
          searchTerm.length > 0 &&
          node.name
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase(),
            ),
      },
    });

    if (parentId) {
      edges.push({
        id: `${parentId}-${node.id}`,

        source: String(parentId),

        target: String(node.id),
      });
    }

    node.children.forEach((child) =>
      traverse(
        child,
        level + 1,
        node.id,
      ),
    );
  };

  roots.forEach((root) =>
    traverse(root, 0),
  );

  return {
    nodes,
    edges,
  };
};