import { getRequest } from "@/utils/connection/network";

const definitionEmployeeApi = "profile/employee-definitions";

export const getDefinitionEmployeeService = async () => {
  const data = await getRequest({
    endPoint: definitionEmployeeApi,
  });
  return data;
};
