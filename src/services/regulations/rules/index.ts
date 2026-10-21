import { getRequest } from "@/utils/connection/network";

const rulesApi = "employee/regulations/rules";

export const getRulesService = async ({
  page = 1,
  perPage = 15,
  filters,
}: {
  page?: number;
  perPage?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: rulesApi,
    query: {
      page,
      per_page: perPage,
      ...filters,
    },
  });
};

export const exportRulesService = async (filters?: Record<string, any>) => {
  return await getRequest({
    endPoint: rulesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const downloadRuleService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: rulesApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
