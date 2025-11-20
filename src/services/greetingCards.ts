import {
  delRequest,
  getRequest,
  postRequest,
  TBody,
} from "@utils/connection/network";

const greetingCardsApi = "greeting-cards";

export const getGreetingCardsService = async ({
  page,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: greetingCardsApi,
    query: { page, q, ...filters },
  });
  return data;
};

export const createGreetingCardService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: greetingCardsApi,
    body: sendData,
  });
  return data;
};

export const deleteGreetingCardService = async ({
  id,
}: {
  id: string | number;
}) => {
  const data = await delRequest({
    endPoint: greetingCardsApi,
    params: id,
  });
  return data;
};

