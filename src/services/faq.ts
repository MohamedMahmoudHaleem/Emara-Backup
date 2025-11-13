import { getRequest } from "@utils/connection/network";

const faqApi = "faqs";

export const getFaqData = async ({ page }: { page: number }) => {
  const data = await getRequest({
    endPoint: faqApi,
    query: { page },
  });
  return data;
};
