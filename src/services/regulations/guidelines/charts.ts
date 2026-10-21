import { ILabeledChartItem } from "@/types/chart.type";
import { getRequest } from "@/utils/connection/network";
import { IChartsParams } from "../../dashboard";

const statisticsAPI = "employee/regulations/guidelines/charts";

export const getGuidelinesFileTypeChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "file-type-counts",
    query: { period },
  });
  return data;
};

export const getGuidelinesCompletedChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "total-counts",
    query: { period },
  });
  return data;
};

export const getGuidelinesFrequentlyChartService = async ({
  period,
}: IChartsParams): Promise<ILabeledChartItem[]> => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "frequently-requests",
    query: { period },
  });
  return data;
};
