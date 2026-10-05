import { getRequest } from "@/utils/connection/network";

const reviewRequestsAPI = "reviewer/tickets";

export const getReviewTicketsService = async () => {
  const { data } = await getRequest({
    endPoint: reviewRequestsAPI,
  });

  return data;
};

export const showReviewTicketService = async ({
  ticketId,
}: {
  ticketId: number | string;
}) => {
  const data = await getRequest({
    endPoint: reviewRequestsAPI,
    params: ticketId,
  });
  return data;
};
