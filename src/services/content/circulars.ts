import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const circularsAPI = "manager/regulations/circulars";

export const getCircularsContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: circularsAPI,
    query: { page, ...filters },
  });
};

export const createCircularsContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: circularsAPI,
    body: sendData,
  });
  return data;
};

export const showCircularsContentService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: circularsAPI,
    params: id,
  });
  return data;
};

export const editCircularsContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: circularsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteCircularsContentService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: circularsAPI,
    params: id,
  });
  return data;
};
