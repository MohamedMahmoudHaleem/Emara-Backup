import { getRequest } from "../utils/connection/network";

const newsApi = "news-articles";

export const getNewsService = async ({ page }: { page: number }) => {
  const data = await getRequest({
    endPoint: newsApi,
    query: { page },
  });
  return data;
};
