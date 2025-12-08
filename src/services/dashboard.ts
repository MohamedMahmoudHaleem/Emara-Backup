import { getRequest } from "@/utils/connection/network";

const statisticsAPI = "statistics";

export const getSummaryService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
  });
  return data;
};

export const getNotesChartService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "notes-chart",
  });
  return data;
};

export const getTasksChartService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "tasks-chart",
  });
  return data;
};

export const getRequestsChartService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "requests-chart",
  });
  return data;
};

export const getApprovedRequestsChartService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
    params: "approved-requests-chart",
  });
  return data;
};
