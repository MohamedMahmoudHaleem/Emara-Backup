import { getRequest } from "@/utils/connection/network";

const regulationsApi = "regulations/guidelines";

export const getGuidelinesService = async ({
  page = 1,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: regulationsApi,
    query: {
      page,
      q,
      ...filters,
    },
  });
  return { ...data, meta };
};

export const exportGuidelinesService = async (
  filters?: Record<string, any>
) => {
  return await getRequest({
    endPoint: regulationsApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const downloadModelService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: regulationsApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
