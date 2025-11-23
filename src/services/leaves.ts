import { getRequest } from "@utils/connection/network";

const leavesApi = "leaves";

export const getLeavesService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: leavesApi,
    query: { page, ...filters },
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

export const getScheduleLeavesService = async ({
  page,
  started_at_from,
  started_at_to,
  per_page,
}: {
  page?: number;
  started_at_from?: string;
  started_at_to?: string;
  per_page?: number;
}) => {
  const data = await getRequest({
    endPoint: leavesApi,
    params: "scheduled",
    query: page
      ? { page, started_at_from, started_at_to, per_page }
      : undefined,
  });
  return data;
};
