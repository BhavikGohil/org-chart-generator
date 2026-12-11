export interface Employee {
  uniqueId: string;
  name: string;
  reportsTo: string;
  title: string;
  department?: string;
  masterShape?: string;
  level?: number;
}

/** Supports both old column names and new column names */
export interface ExcelEmployeeRow {
  // New column names (per requirement)
  No?: string | number;
  Name?: string;
  "Reporting Name"?: string;
  Designation?: string;
  // Legacy column names (backward compat)
  Unique_ID?: string | number;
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
  department: string;
  photo?: string;
  isSelected: boolean;
  hasChildren: boolean;
  collapsed: boolean;
  onToggle?: (nodeId: string) => void;
}