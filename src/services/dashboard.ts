import { getRequest } from "@/utils/connection/network";

const statisticsAPI = "statistics";

export interface IChartsParams {
  period?: string;
}

export const getSummaryService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
  });
  return data;
};

export const getNotesChartService = async ({ period }: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "notes-chart",
    query: { period },
  });
  return data;
};

export const getTasksChartService = async ({ period }: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "tasks-chart",
    query: { period },
  });
  return data;
};

export const getRequestsChartService = async ({ period }: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "requests-chart",
    query: { period },
  });
  return data;
};

export const getApprovedRequestsChartService = async ({
  period,
}: IChartsParams) => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "approved-requests-chart",
    query: { period },
  });
  return data;
};
