import { getRequest } from "@/utils/connection/network";

const employeeVoiceApi = "employee-voice";

export const getEmployeeVoiceCountsService = async () => {
  return await getRequest({
    endPoint: `${employeeVoiceApi}/counts`,
  });
};
