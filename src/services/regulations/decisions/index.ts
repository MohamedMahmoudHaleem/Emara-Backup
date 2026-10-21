import { getRequest } from "@/utils/connection/network";

const decisionsApi = "employee/regulations/decisions";

export const getDecisionsService = async ({
  page = 1,
  perPage = 15,
  filters,
}: {
  page?: number;
  perPage?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: decisionsApi,
    query: {
      page,
      per_page: perPage,
      ...filters,
    },
  });
};

export const exportDecisionsService = async (filters?: Record<string, any>) => {
  return await getRequest({
    endPoint: decisionsApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const downloadDecisionService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: decisionsApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
