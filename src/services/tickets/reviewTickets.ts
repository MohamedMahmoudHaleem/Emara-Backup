import { getRequest } from "@/utils/connection/network";

const reviewRequestsAPI = "reviewer/tickets";

export const getReviewTicketsService = async () => {
  const { data } = await getRequest({
    endPoint: reviewRequestsAPI,
  });

  return data;
};
