
import { EmployeeNodeData, EmployeeTreeNode } from "@/src/types/employee";
import type { Edge, Node } from "reactflow";
import type { PhotoEntry } from "@/src/store/useWizardStore";
import { normalizeName } from "@/src/utils/normalizeName";

export const treeToFlow = (
  roots: EmployeeTreeNode[],
  searchTerm = "",
  collapsedNodes: string[] = [],
  onToggle?: (nodeId: string) => void,
  photos: PhotoEntry[] = [],
) => {
  const nodes: Node<EmployeeNodeData>[] = [];
  const edges: Edge[] = [];

  // Normalize uploaded photo names for matching
  const photoMap = new Map(
    photos.map((photo) => [
      normalizeName(photo.name),
      photo.dataUrl,
    ])
  );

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
        department: node.department ?? "",
        photo: photoMap.get(normalizeName(node.name)),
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
      node.children.forEach((child) =>
        traverse(child, level + 1, node.id)
      );
    }
  };

  roots.forEach((root) => traverse(root, 0));

  return {
    nodes,
    edges,
  };
};
