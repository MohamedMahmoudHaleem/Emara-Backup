import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const meetingsApi = "meetings";

export const showMeetingService = async ({ id }: { id: string }) => {
  const data = await getRequest({
    endPoint: meetingsApi,
    params: id,
  });
  return data;
};

export const getMeetingsService = async ({
  page,
  type,
  q,
  filters,
}: {
  page: number;
  type: "governorate" | "emirate";
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: meetingsApi,
    query: { page, q, ...filters },
    params: type,
  });
  return { ...data, meta };
};

export const createMeetingsService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: meetingsApi,
    body: sendData,
  });
  return data;
};

export const editMeetingsRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: meetingsApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteMeetingsRequestService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: meetingsApi,
    params: id,
  });
  return data;
};
