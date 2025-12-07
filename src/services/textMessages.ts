import { getRequest } from "@/utils/connection/network";

const TextMessagesApi = "text-messages";

export const getTextMessagesService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: TextMessagesApi,
    query: { page, q, ...filters },
  });
  return { ...data, meta };
};

export const exportTextMessagesService = async () => {};

export const exportTextMessagesDetailsService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: TextMessagesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};
