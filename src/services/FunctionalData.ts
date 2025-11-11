import { getRequest } from "@/utils/connection/network";

const employmentDetailsApi = "profile/employment-details";

export const getFunctionalDataService = async () => {
  const data = await getRequest({
    endPoint: employmentDetailsApi,
  });
  return data;
};
