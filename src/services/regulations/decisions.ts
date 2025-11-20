import { getRequest } from "@/utils/connection/network";

const decisionsApi = "regulations/decisions";

export const getDecisionsService = async ({
  page = 1,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: decisionsApi,
    query: {
      page,
      ...(q ? { q } : {}),
      ...filters,
    },
  });
};

export const exportDecisionsService = async () => {
  return await getRequest({
    endPoint: decisionsApi,
    params: "export",
    options: { responseType: "blob" },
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
