import { delRequest, getRequest, postRequest, TBody } from "@/utils/connection/network";

const MeetingsApi = "meetings";

export const getMeetingsService = async () => {
  const data = await getRequest({
    endPoint: MeetingsApi,
  });
  return data;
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
