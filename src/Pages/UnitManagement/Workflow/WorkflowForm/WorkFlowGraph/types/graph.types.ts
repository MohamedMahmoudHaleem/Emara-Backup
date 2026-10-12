export interface IStep {
  id?: number;
  title?: string;
  status: { color?: { value: string; label: string }; name?: string };
  assigned_to?: string[];
  isCurrentStep?: boolean;
}

export type TGraphNode = {
  step: IStep;
  index: number;
};

export type TGraphEdge = {
  fromIndex: number;
  toIndex: number;
};
