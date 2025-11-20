import { getRequest } from "@/utils/connection/network";

const salariesAPI = "profile/salaries";

export const getSalariesService = async ({
  page,
  type,
    q,
  filters,
}: {
  page: number;
  type: "governorate" | "emirate";
   q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: salariesAPI,
    query: { page, q, ...filters  },
    params: type,
  });
  return data;
};

export const getSalaryDetailsService = async (id: number) => {
  const data = await getRequest({
    endPoint: salariesAPI,
    params: id,
  });
  return data;
};

export const exportSalariesService = async () => {
  const data = await getRequest({
    endPoint: salariesAPI,
    params: "export",
    options: { responseType: "blob" },
  });
  return data;
};
