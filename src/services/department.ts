import { getRequest } from "@/utils/connection/network";

const departmentsAPI = "departments";

export const getDepartmentsService = async ({ page }: { page?: number }) => {
  return await getRequest({
    endPoint: departmentsAPI,
    query: { page },
  });
};
