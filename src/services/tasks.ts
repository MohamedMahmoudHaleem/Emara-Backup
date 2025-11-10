import { getRequest } from "@utils/connection/network";

const taskAPI = "tasks";

export const getTasksService = async () => {
  const { data } = await getRequest({
    endPoint: taskAPI,
  });
  return data;
};
