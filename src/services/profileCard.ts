import { getRequest } from "@/utils/connection/network";

const definitionEmployeeApi = "profile/card";

export const getProfileCardService = async () => {
  const data = await getRequest({
    endPoint: definitionEmployeeApi,
  });
  return data;
};
