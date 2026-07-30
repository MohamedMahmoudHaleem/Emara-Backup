import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const webexApi = "webex-meetings";
export const getWebExRequestService = async ({
  page,
  filters,
  q,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: webexApi,
    query: { page, q, ...filters },
  });
  return { ...data, meta };
};
export const exportWebExRequestService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: webexApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};
export const showWebExRequestService = async ({ id }: { id: string }) => {
  const data = await getRequest({
    endPoint: webexApi,
    params: id,
  });
  return data;
};

export const createWebExRequestService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: webexApi,
    body: sendData,
  });
  return data;
};
export const editWebExRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: webexApi,
    body: sendData,
    params: id,
  });
  return data;
};
export const deleteWebExRequestService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: webexApi,
    params: id,
  });
  return data;
};
