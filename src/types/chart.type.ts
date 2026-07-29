export interface IChartItem {
  label: string;
  value: number;
}

export interface ILabeledChartItem extends IChartItem {
  top_type: string;
}
