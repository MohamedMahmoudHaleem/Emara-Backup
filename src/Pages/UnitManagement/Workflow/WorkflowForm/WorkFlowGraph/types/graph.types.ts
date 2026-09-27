export interface IStep {
  title?: string;
  color?: string;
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
