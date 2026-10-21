import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const faqsAPI = "manager/faqs";

export const getFAQContentService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: faqsAPI,
    query: { page, ...filters },
  });
};

export const createFAQContentService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: faqsAPI,
    body: sendData,
  });
  return data;
};

export const editFAQContentService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: faqsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteFAQContentService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: faqsAPI,
    params: id,
  });
  return data;
};
