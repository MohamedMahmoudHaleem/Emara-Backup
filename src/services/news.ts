import { getRequest } from "@utils/connection/network";

const newsApi = "news-articles";

export const getNewsService = async ({
  page,
  type,
}: {
  page: number;
  type: "governorate" | "emirate";
}) => {
  const data = await getRequest({
    endPoint: newsApi,
    query: { page },
    params: type,
  });
  return data;
};
