export interface Employee {
  uniqueId: string;
  name: string;
  reportsTo: string;
  title: string;
  masterShape?: string;
  level?: number;
}

export interface ExcelEmployeeRow {
  Unique_ID?: string | number;
  Name?: string;
  Reports_To?: string;
  Title?: string;
  Master_Shape?: string;
  Level?: string | number;
}

export interface EmployeeTreeNode {
  id: string;
  name: string;
  title: string;
  masterShape?: string;
  children: EmployeeTreeNode[];
}

export interface EmployeeNodeData {
  name: string;
  title: string;
  isSelected?: boolean;
}