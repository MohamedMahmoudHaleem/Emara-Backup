import { ILabeledChartItem } from "@/types/chart.type";
import { getRequest } from "@/utils/connection/network";
import { IChartsParams } from "../dashboard";

const statisticsAPI = "deputy-governor-meetings/charts";

export const getDeputyGovernorMeetingsStatusChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "status-counts",
    query: { period },
  });
  return data;
};

export const getDeputyGovernorMeetingsCompletedChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "completed-requests",
    query: { period },
  });
  return data;
};

export const getDeputyGovernorMeetingsExecutedChartService = async ({
  period,
}: IChartsParams): Promise<ILabeledChartItem[]> => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "executed-meetings",
    query: { period },
  });
  return data;
};
