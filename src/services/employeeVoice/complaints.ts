import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@/utils/connection/network";

const complaintsApi = "employee-voice/complaints";

export const getComplaintsService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: complaintsApi,
    query: {
      page,
      q,
      ...filters,
    },
  });
};

export const exportComplaintsService = async (
  filters?: Record<string, any>
) => {
  return await getRequest({
    endPoint: complaintsApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const createComplaintService = async ({
  payload,
}: {
  payload: FormData;
}) => {
  return await postRequest({
    endPoint: complaintsApi,
    body: payload,
  });
};

export const deleteComplaintService = async ({ id }: { id: number }) => {
  return await delRequest({
    endPoint: complaintsApi,
    params: id,
  });
};

export const getComplaintDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: complaintsApi,
    params: id,
  });
};

export const updateComplaintService = async ({
  id,
  payload,
}: {
  id: number;
  payload: FormData;
}) => {
  return await putRequest({
    endPoint: complaintsApi,
    params: id,
    body: payload,
  });
};
