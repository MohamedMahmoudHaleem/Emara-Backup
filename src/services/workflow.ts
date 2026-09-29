import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const workflowsAPI = "manager/workflows";

export const getWorkflowsService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: workflowsAPI,
    query: { page, ...filters },
  });
};

export const createWorkflowService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: workflowsAPI,
    body: sendData,
  });
  return data;
};

export const showWorkflowService = async ({ id }: { id: number | string }) => {
  const { data } = await getRequest({
    endPoint: workflowsAPI,
    params: id,
  });
  return data;
};

export const editWorkflowService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: workflowsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteWorkflowService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: workflowsAPI,
    params: id,
  });
  return data;
};

export const getWorkflowsOptionsService = async ({
  filters,
}: {
  filters?: Record<string, any>;
} = {}) => {
  const { data } = await getRequest({
    endPoint: workflowsAPI,
    params: "select-options",
    query: filters,
  });
  return data;
};
