import { getRequest } from "@/utils/connection/network";

const faqApi = "employee/faqs";

export const getFaqData = async ({
  page,
  per_page,
  published_at_from,
  published_at_to,
}: {
  page?: number;
  per_page?: number;
  published_at_from?: string;
  published_at_to?: string;
}) => {
  const data = await getRequest({
    endPoint: faqApi,
    query: { page, per_page, published_at_from, published_at_to },
  });
  return data;
};
