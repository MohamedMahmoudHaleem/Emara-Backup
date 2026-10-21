import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const guidelinesAPI = "manager/regulations/guidelines";

export const getGuidelinesContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: guidelinesAPI,
    query: { page, ...filters },
  });
};

export const createGuidelinesContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: guidelinesAPI,
    body: sendData,
  });
  return data;
};

export const showGuidelinesContentService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: guidelinesAPI,
    params: id,
  });
  return data;
};

export const editGuidelinesContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: guidelinesAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteGuidelinesContentService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: guidelinesAPI,
    params: id,
  });
  return data;
};
