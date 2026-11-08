import { getRequest } from "@utils/connection/network";

const usersAPI = "users";

export const getUsersService = async ({
  page,
  me = true,
  filters = {},
}: {
  page?: number;
  me?: boolean;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: usersAPI,
    query: { page, me, ...filters },
  });
  return data;
};
