import { getRequest } from "@/utils/connection/network";

const circularsApi = "regulations/circulars";

export const getCircularsService = async ({
  page = 1,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: circularsApi,
    query: {
      page,
      q,
      ...filters,
    },
  });
};

export const exportCircularsService = async (filters?: Record<string, any>) => {
  return await getRequest({
    endPoint: circularsApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const downloadCircularService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: circularsApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
