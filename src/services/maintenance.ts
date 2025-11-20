import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const maintenanceApi = "maintenance-requests";

export const getMaintenanceRequestsService = async ({
  page,
}: {
  page: number;
}) => {
  const data = await getRequest({
    endPoint: maintenanceApi,
    query: { page },
  });
  return data;
};
export const exportMaintenanceService = async () => {
  const data = await getRequest({
    endPoint: maintenanceApi,
    params: "export",
    options: { responseType: "blob" },
  });
  return data;
};
export const createMaintenanceRequestService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: maintenanceApi,
    body: sendData,
  });
  return data;
};

export const showMaintenanceRequestService = async ({ id }: { id: string }) => {
  const data = await getRequest({
    endPoint: maintenanceApi,
    params: id,
  });
  return data;
};
export const editMaintenanceRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: maintenanceApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteMaintenanceRequestService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: maintenanceApi,
    params: id,
  });
  return data;
};
