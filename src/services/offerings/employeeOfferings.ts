import {
  delRequest,
  getRequest,
  postRequest,
  TBody,
} from "@/utils/connection/network";

const employeeOfferingsAPI = "employee/offerings";
const getTicketsAPI = (id: number | string) => `employee/offerings/${id}/tickets`;

export const showEmployeeOfferingService = async ({
  offeringId,
}: {
  offeringId: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: employeeOfferingsAPI,
    params: offeringId,
  });
  return data;
};

export const getOfferingsSidebarService = async () => {
  return await getRequest({
    endPoint: employeeOfferingsAPI,
  });
};

export const getTicketsService = async ({
  page,
  offeringId,
}: {
  page?: number;
  offeringId: number | string;
}) => {
  return await getRequest({
    endPoint: getTicketsAPI(offeringId),
    query: { page },
  });
};

export const deleteTicketService = async ({
  id,
  offeringId,
}: {
  id: number;
  offeringId: number | string;
}) => {
  const data = await delRequest({
    endPoint: getTicketsAPI(offeringId),
    params: id,
  });
  return data;
};

export const showTicketService = async ({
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

export const createTicketService = async ({
  sendData,
  offeringId,
}: {
  sendData: TBody;
  offeringId: number | string;
}) => {
  const data = await postRequest({
    endPoint: getTicketsAPI(offeringId),
    body: sendData,
  });
  return data;
};
