import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const permissionsAPI = "authorization/permissions";
const rolesAPI = "authorization/roles";
const employeesAPI = "admin/employees";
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

export const getEmployeesService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: employeesAPI,
    query: { page, q, ...filters },
  });
  return { data, meta };
};

// TODO: confirm endpoint with backend
export const exportEmployeesService = async (filters?: Record<string, any>) => {
  return await getRequest({
    endPoint: employeesAPI,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const addEmployeeRoleService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await postRequest({
    endPoint: employeesAPI,
    body: sendData,
    params: `${id}/roles`,
  });
  return data;
};

export const removeEmployeeRoleService = async ({
  id,
  roleId,
}: {
  id: number;
  roleId: number;
}) => {
  return await delRequest({
    endPoint: employeesAPI,
    params: `${id}/roles/${roleId}`,
  });
};

const temporaryRolesAPI = (employeeId: number | string) =>
  `${employeesAPI}/${employeeId}/temporary-role-assignments`;

export const getTemporaryRolesService = async ({
  employeeId,
  page,
}: {
  employeeId: number | string;
  page: number;
}) => {
  const { data, meta } = await getRequest({
    endPoint: temporaryRolesAPI(employeeId),
    query: { page },
  });
  return { data, meta };
};

export const createTemporaryRoleService = async ({
  employeeId,
  sendData,
}: {
  employeeId: number | string;
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: temporaryRolesAPI(employeeId),
    body: sendData,
  });
  return data;
};

export const editTemporaryRoleService = async ({
  employeeId,
  id,
  sendData,
}: {
  employeeId: number | string;
  id: number;
  sendData: TBody;
}) => {
  const data = await putRequest({
    endPoint: temporaryRolesAPI(employeeId),
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteTemporaryRoleService = async ({
  employeeId,
  id,
}: {
  employeeId: number | string;
  id: number;
}) => {
  return await delRequest({
    endPoint: temporaryRolesAPI(employeeId),
    params: id,
  });
};
