import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@/utils/connection/network";

const inquiriesApi = "employee-voice/inquiries";

export const getInquiriesService = async ({
  page,
  filters,
}: {
  page: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: inquiriesApi,
    query: {
      page,
      ...filters,
    },
  });
};

export const exportInquiriesService = async (filters?: Record<string, any>) => {
  return await getRequest({
    endPoint: inquiriesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const createInquiryService = async ({
  payload,
}: {
  payload: {
    title: string;
    type: string;
    description: string;
  };
}) => {
  return await postRequest({
    endPoint: inquiriesApi,
    body: payload,
  });
};

export const deleteInquiryService = async ({ id }: { id: number }) => {
  return await delRequest({
    endPoint: inquiriesApi,
    params: id,
  });
};

export const getInquiryDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: inquiriesApi,
    params: id,
  });
};

export const updateInquiryService = async ({
  id,
  payload,
}: {
  id: number;
  payload: {
    title: string;
    type: string;
    description: string;
  };
}) => {
  return await putRequest({
    endPoint: inquiriesApi,
    params: id,
    body: payload,
  });
};
