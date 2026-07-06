import { getRequest, putRequest, TBody } from "@/utils/connection/network";

const profileApi = "profile";

export const getProfileService = async () => {
  const data = await getRequest({
    endPoint: profileApi,
  });
  return data;
};

export const getMenuProfileService = async () => {
  const { data } = await getRequest({
    endPoint: `${profileApi}/menu`,
  });
  return data;
};

export const editProfileService = async ({ sendData }: { sendData: TBody }) => {
  const data = await putRequest({
    endPoint: profileApi,
    body: sendData,
  });
  return data;
};
