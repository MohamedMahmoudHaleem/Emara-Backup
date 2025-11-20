import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const deputyGovernorMeetingsApi = "deputy-governor-meetings";

export const getDeputyGovernorMeetingsRequestService = async ({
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
  const data = await getRequest({
    endPoint: deputyGovernorMeetingsApi,
    query: { page, q, ...filters  },
    params: type,
    
  });
  return data;
};
export const exportDeputyGovernorMeetingsService = async () => {
  const data = await getRequest({
    endPoint: deputyGovernorMeetingsApi,
    params: "export",
    options: { responseType: "blob" },
  });
  return data;
};
export const createDeputyGovernorMeetingRequestService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: deputyGovernorMeetingsApi,
    body: sendData,
  });
  return data;
};

export const showDeputyGovernorMeetingRequestService = async ({
  id,
}: {
  id: string;
}) => {
  const data = await getRequest({
    endPoint: deputyGovernorMeetingsApi,
    params: id,
  });
  return data;
};

export const editDeputyGovernorMeetingRequestService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: string;
}) => {
  const data = await putRequest({
    endPoint: deputyGovernorMeetingsApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteDeputyGovernorMeetingRequestService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: deputyGovernorMeetingsApi,
    params: id,
  });
  return data;
};
