import { getRequest } from "@/utils/connection/network";

const statisticsAPI = "statistics";

export const getSummaryService = async () => {
  const { data } = await getRequest({
    endPoint: statisticsAPI,
  });
  return data;
};
