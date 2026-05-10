import { getRequest } from "@utils/connection/network";

const leavesApi = "leaves";

export const getLeavesService = async () => {
  const data = await getRequest({
    endPoint: leavesApi,
  });
  return data;
};

export const exportLeavesService = async (filters?: Record<string, any>) => {
  const data = await getRequest({
    endPoint: leavesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};
