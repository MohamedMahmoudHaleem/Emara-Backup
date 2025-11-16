import { getRequest } from "@/utils/connection/network";

const TextMessagesApi = "text-messages";

export const getTextMessagesService = async ({ page }: { page: number }) => {
  const { data, meta } = await getRequest({
    endPoint: TextMessagesApi,
    query: { page },
  });
  return { ...data, meta };
};

export const getTextMessagesDetailsService = async (id: number) => {
  const data = await getRequest({
    endPoint: TextMessagesApi,
    params: id,
  });
  return data;
};
