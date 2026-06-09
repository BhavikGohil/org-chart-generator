export interface Employee {
  uniqueId: string;
  name: string;
  reportsTo: string;
  title: string;
  masterShape?: string;
}

export interface EmployeeNode {
  id: string;
  name: string;
  title: string;
  children: EmployeeNode[];
}