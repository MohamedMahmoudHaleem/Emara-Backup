export type TGraphNode = {
  id: string;
  label: string;
  size: number;
  color: string;
  department: string;
  level: string;
  position: string;
};

export type TGraphEdge = {
  source: string;
  target: string;
  type: string;
};
