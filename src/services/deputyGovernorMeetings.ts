import { getRequest, postRequest, TBody } from "@/utils/connection/network";

const deputyGovernorMeetingsApi = "deputy-governor-meetings";

export const getDeputyGovernorMeetingsRequestService = async ({
  page,
}: {
  page: number;
}) => {
  const data = await getRequest({
    endPoint: deputyGovernorMeetingsApi,
    query: { page },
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

export const EditDeputyGovernorMeetingRequestService = async ({
  sendData,
  id,
}: {
  sendData: any;
  id: string;
}) => {
  const data = await getRequest({
    endPoint: deputyGovernorMeetingsApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteDeputyGovernorMeetingRequestService = async ({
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
