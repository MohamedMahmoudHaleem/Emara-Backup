import {
  delRequest,
  getRequest,
  patchRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const ticketsAPI = "manager/tickets";
const employeeTicketsAPI = "employee/tickets";  

export const getTicketsService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: ticketsAPI,
    query: { page, ...filters },
  });
};

export const createTicketService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: ticketsAPI,
    body: sendData,
  });
  return data;
};

export const showTicketService = async ({ id }: { id: number | string }) => {
  const { data } = await getRequest({
    endPoint: ticketsAPI,
    params: id,
  });
  return data;
};

export const editTicketService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: ticketsAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteTicketService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: ticketsAPI,
    params: id,
  });
  return data;
};

export const toggleTicketStatusService = async ({ id }: { id: number }) => {
  const data = await patchRequest({
    endPoint: ticketsAPI,
    params: id + "/toggle",
  });
  return data;
};

export const getTicketsSidebarService = async () => {
  return await getRequest({
    endPoint: employeeTicketsAPI + "/sidebar",
  });
};
