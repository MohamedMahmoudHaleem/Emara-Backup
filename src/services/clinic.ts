import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const clinicAPI = "clinic-requests";

export const getClinicService = async ({
  page,
  filters,
}: {
  page: number;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: clinicAPI,
    query: { page, ...filters },
  });
  return { ...data, meta };
};
export const exportClinicService = async (filters?: Record<string, any>) => {
  const data = await getRequest({
    endPoint: clinicAPI,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};

export const createClinicService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: clinicAPI,
    body: sendData,
  });
  return data;
};

export const showClinicService = async ({ id }: { id: number }) => {
  const { data } = await getRequest({
    endPoint: clinicAPI,
    params: id,
  });
  return data;
};

export const editClinicService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: clinicAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteClinicService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: clinicAPI,
    params: id,
  });
  return data;
};
