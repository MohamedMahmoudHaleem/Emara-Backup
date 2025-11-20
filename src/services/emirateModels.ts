import { getRequest } from "@utils/connection/network";

const modelsApi = "emirate-forms";

export const getModelsService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: modelsApi,
    query: { page, q, ...filters },
  });
  return data;
};

export const downloadModelService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: modelsApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
