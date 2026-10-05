import {
  delRequest,
  getRequest,
  postRequest,
  TBody,
} from "@/utils/connection/network";

const employeeTicketsAPI = "employee/tickets";
const getCasesAPI = (id: number | string) => `employee/tickets/${id}/cases`;

export const showEmployeeTicketService = async ({
  ticketId,
}: {
  ticketId: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: employeeTicketsAPI,
    params: ticketId,
  });
  return data;
};

export const getTicketsSidebarService = async () => {
  return await getRequest({
    endPoint: employeeTicketsAPI,
  });
};

export const getCasesService = async ({
  page,
  ticketId,
}: {
  page?: number;
  ticketId: number | string;
}) => {
  return await getRequest({
    endPoint: getCasesAPI(ticketId),
    query: { page },
  });
};

export const deleteCaseService = async ({
  id,
  ticketId,
}: {
  id: number;
  ticketId: number | string;
}) => {
  const data = await delRequest({
    endPoint: getCasesAPI(ticketId),
    params: id,
  });
  return data;
};

export const showCaseService = async ({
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

export const createCaseService = async ({
  sendData,
  ticketId,
}: {
  sendData: TBody;
  ticketId: number | string;
}) => {
  const data = await postRequest({
    endPoint: getCasesAPI(ticketId),
    body: sendData,
  });
  return data;
};
