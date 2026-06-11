import { EmployeeTreeNode } from "@/src/types/employee";

export const getManagerIds = (
  nodes: EmployeeTreeNode[],
): string[] => {
  const managerIds: string[] = [];

  const traverse = (
    node: EmployeeTreeNode,
  ) => {
    if (node.children.length > 0) {
      managerIds.push(node.id);
    }

    node.children.forEach(traverse);
  };

  nodes.forEach(traverse);

  return managerIds;
};