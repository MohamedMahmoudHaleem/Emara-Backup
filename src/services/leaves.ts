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

export const getScheduleLeavesService = async ({ page, started_at_from, started_at_to, per_page }: { page?: number, started_at_from?: string, started_at_to?: string, per_page?: number }) => {
  console.log("🚀 ~ getScheduleLeavesService ~ started_at_from:", started_at_from)
  const data = await getRequest({
    endPoint: scheduleLeavesApi,
    query: page ? { page, started_at_from, started_at_to, per_page } : undefined,
  });
  return data;
};
