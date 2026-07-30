import { ILabeledChartItem } from "@/types/chart.type";
import { getRequest } from "@/utils/connection/network";
import { IChartsParams } from "../dashboard";

const statisticsAPI = "media-coverages/charts";

export const getMediaCoverageStatusChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "status-counts",
    query: { period },
  });
  return data;
};

export const getMediaCoverageCompletedChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "completed-requests",
    query: { period },
  });
  return data;
};

export const getMediaCoverageFrequentlyChartService = async ({
  period,
}: IChartsParams): Promise<ILabeledChartItem[]> => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "frequently-requests",
    query: { period },
  });
  return data;
};
