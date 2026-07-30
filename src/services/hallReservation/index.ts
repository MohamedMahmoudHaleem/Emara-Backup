import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@utils/connection/network";

const hallReservationAPI = "hall-reservation-requests";
const hallsAPI = "halls";

export const getHallReservationService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: hallReservationAPI,
    query: { page, q, ...filters },
  });
  return { ...data, meta };
};

export const exportHallReservationsService = async (
  filters?: Record<string, any>
) => {
  return await getRequest({
    endPoint: hallReservationAPI,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const createHallReservationService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: hallReservationAPI,
    body: sendData,
  });
  return data;
};

export const showHallReservationService = async ({ id }: { id: number }) => {
  const { data } = await getRequest({
    endPoint: hallReservationAPI,
    params: id,
  });
  return data;
};

export const editHallReservationService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: hallReservationAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteHallReservationService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: hallReservationAPI,
    params: id,
  });
  return data;
};

export const getHallsService = async ({ page }: { page?: number }) => {
  return await getRequest({
    endPoint: hallsAPI,
    query: { page },
  });
};