import { IWorkflow } from "../../../workflow.type";

export type TGraphNode = {
  id: string;
  label: string;
  size: number;
  color: string;
  level: string;
  workflow: IWorkflow;
};

export type TGraphEdge = {
  source: string;
  target: string;
  type: string;
};
