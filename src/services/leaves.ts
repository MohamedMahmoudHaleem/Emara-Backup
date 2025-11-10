import { getRequest } from "@utils/connection/network";

const leavesApi = "leaves";
const scheduleLeavesApi = "leaves/scheduled";

export const getLeavesService = async ({ page }: { page?: number }) => {
  const data = await getRequest({
    endPoint: leavesApi,
    query: page ? { page } : undefined,
  });
  return data;
};

export const getScheduleLeavesService = async ({ page }: { page?: number }) => {
  const data = await getRequest({
    endPoint: scheduleLeavesApi,
    query: page ? { page } : undefined,
  });
  return data;
};
