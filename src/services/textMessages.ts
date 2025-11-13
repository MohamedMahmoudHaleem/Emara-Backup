import { delRequest, getRequest, postRequest, putRequest, TBody } from "@/utils/connection/network";

const TextMessagesApi = "text-messages";







export const getTextMessagesService = async () => {
  const { data, meta } = await getRequest({
    endPoint: TextMessagesApi,
  });
  return { ...data, meta };
};


export const getTextMessagesDetailsService = async (id: number) => {
  const data = await getRequest({
    endPoint: `${TextMessagesApi}/${id}`,
  });
  return data;
};
