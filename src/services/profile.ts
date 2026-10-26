import { getRequest } from "@/utils/connection/network";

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
