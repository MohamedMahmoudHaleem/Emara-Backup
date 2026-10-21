import { getRequest } from "@/utils/connection/network";

const guidelinesApi = "employee/regulations/guidelines";

export const getGuidelinesService = async ({
  page = 1,
  perPage = 15,
  filters,
}: {
  page?: number;
  perPage?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: guidelinesApi,
    query: {
      page,
      per_page: perPage,
      ...filters,
    },
  });
};

export const exportGuidelinesService = async (
  filters?: Record<string, any>
) => {
  return await getRequest({
    endPoint: guidelinesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const downloadModelService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: guidelinesApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
