import { getRequest, postRequest, TBody } from "@utils/connection/network";

const taskAPI = "tasks";

export const getTasksService = async () => {
  const { data } = await getRequest({
    endPoint: taskAPI,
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
