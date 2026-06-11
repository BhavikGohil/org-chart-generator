export interface Employee {
  uniqueId: string;
  name: string;
  reportsTo: string;
  title: string;
  department?: string;
  masterShape?: string;
  level?: number;
}

export interface ExcelEmployeeRow {
  Unique_ID?: string | number;
  Name?: string;
  Reports_To?: string;
  Title?: string;
  Department?: string;
  Master_Shape?: string;
  Level?: string | number;
}

export interface EmployeeTreeNode {
  id: string;
  name: string;
  title: string;
  department?: string;
  masterShape?: string;
  children: EmployeeTreeNode[];
}

export interface EmployeeNodeData {
  id: string;
  name: string;
  title: string;
  department?: string;

  isSelected?: boolean;

  hasChildren?: boolean;

  collapsed?: boolean;

  onToggle?: (
    nodeId: string,
  ) => void;
}