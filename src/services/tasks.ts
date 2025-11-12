import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const taskAPI = "tasks";

export const getTasksService = async () => {
  const { data } = await getRequest({
    endPoint: taskAPI,
  });
  return data;
};

export const showTaskService = async ({ id }: { id: number }) => {
  const { data } = await getRequest({
    endPoint: taskAPI,
    params: id,
  });
  return data;
};

export const createTaskService = async ({ sendData }: { sendData: TBody }) => {
  const data = await postRequest({
    endPoint: taskAPI,
    body: sendData,
  });
  return data;
};

export const editTaskService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: taskAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteTaskService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: taskAPI,
    params: id,
  });
  return data;
};
