export interface IStep {
  title?: string;
  status: { color?: { value: string; label: string }; name?: string };
  assigned_to?: string[];
}

export type TGraphNode = {
  step: IStep;
  index: number;
};

export type TGraphEdge = {
  fromIndex: number;
  toIndex: number;
};
