import {
  delRequest,
  getRequest,
  patchRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const offeringsAPI = "manager/offerings";

export const getOfferingsService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: offeringsAPI,
    query: { page, ...filters },
  });
};

export const createOfferingService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: offeringsAPI,
    body: sendData,
  });
  return data;
};

export const showOfferingService = async ({ id }: { id: number | string }) => {
  const { data } = await getRequest({
    endPoint: offeringsAPI,
    params: id,
  });
  return data;
};

export const editOfferingService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: offeringsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteOfferingService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: offeringsAPI,
    params: id,
  });
  return data;
};

export const toggleOfferingStatusService = async ({ id }: { id: number }) => {
  const data = await patchRequest({
    endPoint: offeringsAPI,
    params: id + "/toggle",
  });
  return data;
};
