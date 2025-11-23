import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const hospitalityApi = "hospitality-requests";

export const getHospitalityRequestsService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: hospitalityApi,
    query: { page, q, ...filters },
  });
  return data;
};

export const exportHospitalityRequestsService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: hospitalityApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};

export const createHospitalityRequestService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: hospitalityApi,
    body: sendData,
  });
  return data;
};

export const showHospitalityRequestService = async ({ id }: { id: string }) => {
  const data = await getRequest({
    endPoint: hospitalityApi,
    params: id,
  });
  return data;
};

export const editHospitalityRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: hospitalityApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteHospitalityRequestService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: hospitalityApi,
    params: id,
  });
  return data;
};
