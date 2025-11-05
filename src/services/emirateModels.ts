import { getRequest } from "@utils/connection/network";

const modelsApi = "emirate-forms";

export const getModelsService = async ({ page }: { page: number }) => {
  const data = await getRequest({
    endPoint: modelsApi,
    query: { page },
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
