import { getRequest } from "@/utils/connection/network";

const salariesAPI = "profile/salaries";

export const getSalariesService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: salariesAPI,
    query: { page, q, ...filters },
  });
  return { ...data, meta };
};

export const getSalaryDetailsService = async (id: number) => {
  const data = await getRequest({
    endPoint: salariesAPI,
    params: id,
  });
  return data;
};

export const exportSalariesService = async (filters?: Record<string, any>) => {
  const data = await getRequest({
    endPoint: salariesAPI,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};
