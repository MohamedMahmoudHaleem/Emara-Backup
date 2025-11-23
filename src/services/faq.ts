import { getRequest } from "@utils/connection/network";

const faqApi = "faqs";

export const getFaqData = async ({ page, q }: { page: number; q: string }) => {
  const data = await getRequest({
    endPoint: faqApi,
    query: { page, ...(q ? { q } : {}) },
  });
  return data;
};
