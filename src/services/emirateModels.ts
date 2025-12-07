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

