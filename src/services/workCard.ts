import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const workCardApi = "business-cards";

export const getWorkCardRequestsService = async ({
  page,
}: {
  page: number;
}) => {
  const data = await getRequest({
    endPoint: workCardApi,
    query: { page },
  });
  return data;
};
export const exportWorkCardService = async () => {
  const data = await getRequest({
    endPoint: workCardApi,
    params: "export",
    options: { responseType: "blob" },
  });
  return data;
};

export const createWorkCardRequestService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: workCardApi,
    body: sendData,
  });
  return data;
};

export const showWorkCardRequestService = async ({ id }: { id: string }) => {
  const data = await getRequest({
    endPoint: workCardApi,
    params: id,
  });
  return data;
};

export const editWorkCardRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: workCardApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteWorkCardRequestService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: workCardApi,
    params: id,
  });
  return data;
};
