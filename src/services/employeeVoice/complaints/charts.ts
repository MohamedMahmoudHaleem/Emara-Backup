import { ILabeledChartItem } from "@/types/chart.type";
import { getRequest } from "@/utils/connection/network";
import { IChartsParams } from "../../dashboard";

const statisticsAPI = "employee-voice/complaints/charts";

export const getComplaintsPriorityChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "priority-counts",
    query: { period },
  });
  return data;
};

export const getComplaintsCompletedChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "completed-requests",
    query: { period },
  });
  return data;
};

export const getComplaintsFrequentlyChartService = async ({
  period,
}: IChartsParams): Promise<ILabeledChartItem[]> => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "frequently-requests",
    query: { period },
  });
  return data;
};
