import { getRequest, patchRequest } from "@/utils/connection/network";

const reviewerOfferingsAPI = "reviewer/offerings";
const getTicketsAPI = (id: number | string) => `reviewer/offerings/${id}/tickets`;

export const getReviewOfferingsService = async () => {
  const { data } = await getRequest({
    endPoint: reviewerOfferingsAPI,
  });

  return data;
};

export const showReviewOfferingService = async ({
  offeringId,
}: {
  offeringId: number | string;
}) => {
  const data = await getRequest({
    endPoint: reviewerOfferingsAPI,
    params: offeringId,
  });
  return data;
};

export const getReviewerTicketsService = async ({
  page,
  offeringId,
  filters,
}: {
  page?: number;
  offeringId: number | string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: getTicketsAPI(offeringId),
    query: { page, ...filters },
  });
};

export const showReviewTicketService = async ({
  id,
  offeringId,
}: {
  id: number | string;
  offeringId: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: getTicketsAPI(offeringId),
    params: id,
  });
  return data;
};

export const acceptTicketService = async ({
  id,
  offeringId,
}: {
  id: number | string;
  offeringId: number | string;
}) => {
  const data = await patchRequest({
    endPoint: getTicketsAPI(offeringId),
    params: id + "/approve",
    body: { comment: "approved" },
  });
  return data;
};

export const rejectTicketService = async ({
  id,
  offeringId,
  comment,
}: {
  id: number | string;
  offeringId: number | string;
  comment: string;
}) => {
  const data = await patchRequest({
    endPoint: getTicketsAPI(offeringId),
    params: id + "/reject",
    body: { comment },
  });
  return data;
};
