import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const decisionsAPI = "manager/regulations/decisions";

export const getDecisionsContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: decisionsAPI,
    query: { page, ...filters },
  });
};

export const createDecisionsContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: decisionsAPI,
    body: sendData,
  });
  return data;
};

export const showDecisionsContentService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: decisionsAPI,
    params: id,
  });
  return data;
};

export const editDecisionsContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: decisionsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteDecisionsContentService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: decisionsAPI,
    params: id,
  });
  return data;
};
