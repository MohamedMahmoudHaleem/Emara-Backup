import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const technicalSupportApi = "technical-support-requests";

export const getTechnicalSupportRequestsService = async ({
  page,
  filters,
}: {
  page: number;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: technicalSupportApi,
    query: { page, ...filters },
  });
  return { ...data, meta };
};

export const exportTechnicalSupportRequestsService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: technicalSupportApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};
export const createTechnicalSupportRequestService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: technicalSupportApi,
    body: sendData,
  });
  return data;
};

export const showTechnicalSupportRequestService = async ({
  id,
}: {
  id: string;
}) => {
  const data = await getRequest({
    endPoint: technicalSupportApi,
    params: id,
  });
  return data;
};

export const editTechnicalSupportRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: technicalSupportApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteTechnicalSupportRequestService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: technicalSupportApi,
    params: id,
  });
  return data;
};
