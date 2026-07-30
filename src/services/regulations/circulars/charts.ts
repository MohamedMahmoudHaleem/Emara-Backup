import { ILabeledChartItem } from "@/types/chart.type";
import { getRequest } from "@/utils/connection/network";
import { IChartsParams } from "../../dashboard";

const statisticsAPI = "regulations/circulars/charts";

export const getCircularsFileTypeChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "file-type-counts",
    query: { period },
  });
  return data;
};

export const getCircularsCompletedChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "completed-requests",
    query: { period },
  });
  return data;
};

export const getCircularsFrequentlyChartService = async ({
  period,
}: IChartsParams): Promise<ILabeledChartItem[]> => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "frequently-requests",
    query: { period },
  });
  return data;
};
