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
  filters,
}: {
  page: number;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: maintenanceApi,
    query: { page, ...filters },
  });
  return data;
};
export const exportMaintenanceService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: maintenanceApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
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
