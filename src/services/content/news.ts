import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const newsAPI = "manager/news-articles";

export const getNewsContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: newsAPI,
    query: { page, ...filters },
  });
};

export const createNewsContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: newsAPI,
    body: sendData,
  });
  return data;
};

export const showNewsContentService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: newsAPI,
    params: id,
  });
  return data;
};

export const editNewsContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: newsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteNewsContentService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: newsAPI,
    params: id,
  });
  return data;
};
