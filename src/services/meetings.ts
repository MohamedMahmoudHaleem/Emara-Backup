import { delRequest, getRequest, postRequest, putRequest, TBody } from "@/utils/connection/network";

const MeetingsApi = "meetings";

export const getMeetingsService = async () => {
  const { data, meta } = await getRequest({
    endPoint: MeetingsApi,
  });
  return { ...data, meta };
};


export const createMeetingsService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: MeetingsApi,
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
    endPoint: MeetingsApi,
    body: sendData,
    params: id,
  });
  return data;
};


export const deleteMeetingsRequestService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await delRequest({
    endPoint: MeetingsApi,
    params: id,
  });
  return data;
};




const usersMeetingsApi = "users";

export const getUsersMeetingsService = async () => {
  const data = await getRequest({
    endPoint: usersMeetingsApi,
  });
  return data;
};
