import { getRequest } from "@/utils/connection/network";

const rulesApi = "regulations/rules";

export const getRulesService = async ({
  page = 1,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: rulesApi,
    query: {
      page,
      ...(q ? { q } : {}),
      ...filters,
    },
  });
};

export const exportRulesService = async () => {
  return await getRequest({
    endPoint: rulesApi,
    params: "export",
    options: { responseType: "blob" },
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
