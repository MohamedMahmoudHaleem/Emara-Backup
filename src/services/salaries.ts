import { getRequest } from "@/utils/connection/network";

const salariesAPI = "salaries";

export const getSalariesService = async () => {
  const { data } = await getRequest({
    endPoint: salariesAPI,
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
