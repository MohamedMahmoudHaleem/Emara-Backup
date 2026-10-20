import { getRequest, postRequest, TBody } from "@/utils/connection/network";

const newsApi = "employee/news-articles";

export const getNewsService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: newsApi,
    query: { page, q, ...filters },
  });
  return data;
};

export const createNewsService = async ({
  type,
  sendData,
}: {
  type: "governorate" | "emirate";
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: newsApi,
    params: type,
    body: sendData,
  });
  return data;
};
