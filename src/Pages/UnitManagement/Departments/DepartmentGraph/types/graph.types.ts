import { IDepartment } from "../../department.type";

export type TGraphNode = {
  id: string;
  label: string;
  size: number;
  color: string;
  level: string;
  department: IDepartment;
};

export type TGraphEdge = {
  source: string;
  target: string;
  type: string;
};
