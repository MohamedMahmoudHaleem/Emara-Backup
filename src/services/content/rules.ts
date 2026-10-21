import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const rulesAPI = "manager/regulations/rules";

export const getRulesContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: rulesAPI,
    query: { page, ...filters },
  });
};

export const createRulesContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: rulesAPI,
    body: sendData,
  });
  return data;
};

export const showRulesContentService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: rulesAPI,
    params: id,
  });
  return data;
};

export const editRulesContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: rulesAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteRulesContentService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: rulesAPI,
    params: id,
  });
  return data;
};
