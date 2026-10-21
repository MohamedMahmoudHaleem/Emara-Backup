import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const policiesAPI = "manager/regulations/policies";

export const getPoliciesContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: policiesAPI,
    query: { page, ...filters },
  });
};

export const createPoliciesContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: policiesAPI,
    body: sendData,
  });
  return data;
};

export const showPoliciesContentService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: policiesAPI,
    params: id,
  });
  return data;
};

export const editPoliciesContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: policiesAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deletePoliciesContentService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: policiesAPI,
    params: id,
  });
  return data;
};
