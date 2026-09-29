import {
  delRequest,
  getRequest,
  patchRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const formsAPI = "manager/forms";

export const getFormsService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: formsAPI,
    query: { page, ...filters },
  });
};

export const createFormService = async ({ sendData }: { sendData: TBody }) => {
  const data = await postRequest({
    endPoint: formsAPI,
    body: sendData,
  });
  return data;
};

export const showFormService = async ({ id }: { id: number | string }) => {
  const data = await getRequest({
    endPoint: formsAPI,
    params: id,
  });
  return data;
};

export const editFormService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: formsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteFormService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: formsAPI,
    params: id,
  });
  return data;
};

export const toggleFormStatusService = async ({ id }: { id: number }) => {
  const data = await patchRequest({
    endPoint: formsAPI,
    params: id + "/toggle",
  });
  return data;
};

export const getFormsOptionsService = async ({
  filters,
}: {
  filters?: Record<string, any>;
} = {}) => {
  const { data } = await getRequest({
    endPoint: formsAPI,
    params: "select-options",
    query: filters,
  });
  return data;
};