import { Employee, EmployeeTreeNode } from "@/src/types/employee";

export const buildHierarchy = (
  employees: Employee[]
): EmployeeTreeNode[] => {
  const nodeMap = new Map<
    string,
    EmployeeTreeNode
  >();

  const roots: EmployeeTreeNode[] = [];

employees.forEach((employee) => {
  nodeMap.set(employee.name, {
    id: employee.uniqueId,
    name: employee.name,
    title: employee.title,
    department: employee.department,
    masterShape: employee.masterShape,
    children: [],
  });
});

  employees.forEach((employee) => {
    const node = nodeMap.get(employee.name);

    if (!node) return;

    if (!employee.reportsTo) {
      roots.push(node);
      return;
    }

    const parent = nodeMap.get(
      employee.reportsTo
    );

    if (parent) {
      parent.children.push(node);
    } else {
      roots.push(node);
    }
  });

  return roots;
};