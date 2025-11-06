import { getRequest } from "@/utils/connection/network";

const definitionEmployeeApi = "attachments/employee-documents";

export const getDefinitionEmployeeService = async () => {
  const data = await getRequest({
    endPoint: definitionEmployeeApi,
  });
  return data;
};
