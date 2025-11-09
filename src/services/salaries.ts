import { getRequest } from "@/utils/connection/network";

const ENDPOINTS = {
  salaries: "profile/salaries",
  salaryDetails: "profile/salaries",
};

export const getSalariesService = async ({ page }: { page: number }) => {
  const data = await getRequest({
    endPoint: ENDPOINTS.salaries,
    query: { page },
  });
  return data;
};

export const getSalaryDetailsService = async (id: number) => {
  const data = await getRequest({
    endPoint: `${ENDPOINTS.salaryDetails}/${id}`,
  });
  return data;
};
