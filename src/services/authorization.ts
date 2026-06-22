import { getRequest } from "@utils/connection/network";

const permissionsAPI = "authorization/permissions";
const rolesAPI = "authorization/roles";

export const getPermissionsService = async () => {
  const { data, meta } = await getRequest({
    endPoint: permissionsAPI,
  });
  return { ...data, meta };
};

export const getRolesService = async ({ page }: { page: number }) => {
  const { data, meta } = await getRequest({
    endPoint: rolesAPI,
    query: { page },
  });
  return { data, meta };
};
