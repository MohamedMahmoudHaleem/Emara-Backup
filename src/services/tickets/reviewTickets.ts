import { getRequest, patchRequest } from "@/utils/connection/network";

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

export const acceptCaseService = async ({
  id,
  ticketId,
}: {
  id: number | string;
  ticketId: number | string;
}) => {
  const data = await patchRequest({
    endPoint: getCasesAPI(ticketId),
    params: id + "/approve",
    body: { comment: "approved" },
  });
  return data;
};

export const rejectCaseService = async ({
  id,
  ticketId,
  comment,
}: {
  id: number | string;
  ticketId: number | string;
  comment: string;
}) => {
  const { data } = await patchRequest({
    endPoint: getCasesAPI(ticketId),
    params: id + "/reject",
    body: { comment },
  });
  return data;
};
