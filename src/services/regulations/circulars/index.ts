import { getRequest } from "@/utils/connection/network";

const circularsApi = "employee/regulations/circulars";

export const getCircularsService = async ({
  page = 1,
  perPage = 15,
  filters,
}: {
  page?: number;
  perPage?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: circularsApi,
    query: {
      page,
      per_page: perPage,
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
