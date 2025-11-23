import { getRequest } from "@/utils/connection/network";

const newsApi = "news-articles";

export const getNewsService = async ({
  page,
  type,
  q,
  filters,
}: {
  page: number;
  type: "governorate" | "emirate";
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: newsApi,
    query: { page, q, ...filters },
    params: type,
  });
  return data;
};
