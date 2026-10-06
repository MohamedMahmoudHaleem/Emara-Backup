import { getRequest } from "@/utils/connection/network";

const reviewRequestsAPI = "reviewer/tickets";
const getCasesAPI = (id: number | string) => `reviewer/tickets/${id}/cases`;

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

export const getReviewerCasesService = async ({
  page,
  ticketId,
  filters,
}: {
  page?: number;
  ticketId: number | string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: getCasesAPI(ticketId),
    query: { page, ...filters },
  });
};

export const showReviewCaseService = async ({
  id,
  ticketId,
}: {
  id: number | string;
  ticketId: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: getCasesAPI(ticketId),
    params: id,
  });
  return data;
};
