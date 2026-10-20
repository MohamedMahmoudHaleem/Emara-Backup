import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

// TODO: Confirm the final endpoint with the backend docs
const bannersAPI = "manager/banners";

export const getBannersService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: bannersAPI,
    query: { page, ...filters },
  });
};

export const createBannerService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: bannersAPI,
    body: sendData,
  });
  return data;
};

export const showBannerService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: bannersAPI,
    params: id,
  });
  return data;
};

export const editBannerService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: bannersAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteBannerService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: bannersAPI,
    params: id,
  });
  return data;
};
