import { getRequest } from "@utils/connection/network";

const usersAPI = "users";

export const getUsersService = async ({ page }: { page?: number }) => {
  const data = await getRequest({
    endPoint: usersAPI,
    query: { page },
  });
  return data;
};
