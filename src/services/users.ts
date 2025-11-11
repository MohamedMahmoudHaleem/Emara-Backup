import { getRequest } from "@utils/connection/network";

const usersAPI = "users";

export const getUsersService = async ({
  page,
  me = true,
}: {
  page?: number;
  me?: boolean;
}) => {
  const data = await getRequest({
    endPoint: usersAPI,
    query: { page, me },
  });
  return data;
};
