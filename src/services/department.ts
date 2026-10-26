import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const departmentsAPI = "departments";

export const getDepartmentsService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: departmentsAPI,
    query: { page, ...filters, only_parents: "1" },
  });
};

export const createDepartmentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: departmentsAPI,
    body: sendData,
  });
  return data;
};

export const showDepartmentService = async ({ id }: { id: number | string }) => {
  const { data } = await getRequest({
    endPoint: departmentsAPI,
    params: id,
  });
  return data;
};

export const editDepartmentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: departmentsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteDepartmentService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: departmentsAPI,
    params: id,
  });
  return {...data, id};
};

export const getDepartmentsOptionsService = async ({
  filters,
}: {
  filters?: Record<string, any>;
} = {}) => {
  const { data } = await getRequest({
    endPoint: "manager/departments",
    params: "select-options",
    query: filters,
  });
  return data;
};
