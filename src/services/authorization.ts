import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const permissionsAPI = "authorization/permissions";
const rolesAPI = "authorization/roles";
const employeesAPI = "authorization/employees";
const abilitiesAPI = "abilities";

export const getPermissionsService = async () => {
  const { data } = await getRequest({
    endPoint: permissionsAPI,
  });
  return data;
};

export const getAbilitiesService = async () => {
  const { data } = await getRequest({
    endPoint: abilitiesAPI,
  });
  return data;
};

export const getRolesService = async ({ page }: { page: number }) => {
  return await getRequest({
    endPoint: rolesAPI,
    query: { page },
  });
};

export const createRoleService = async ({ sendData }: { sendData: TBody }) => {
  const data = await postRequest({
    endPoint: rolesAPI,
    body: sendData,
  });
  return data;
};

export const showRoleService = async ({ id }: { id: number | string }) => {
  const { data } = await getRequest({
    endPoint: rolesAPI,
    params: id,
  });
  return data;
};

export const editRoleService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: rolesAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteRoleService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: rolesAPI,
    params: id,
  });
  return data;
};

export const getEmployeesService = async ({ page }: { page: number }) => {
  const { data, meta } = await getRequest({
    endPoint: employeesAPI,
    query: { page },
  });
  return { data, meta };
};

export const editEmployeeService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: employeesAPI,
    body: sendData,
    params: id,
  });
  return data;
};