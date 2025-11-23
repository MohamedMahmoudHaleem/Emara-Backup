import { getRequest } from "@/utils/connection/network";

const policiesApi = "regulations/policies";

export const getPoliciesService = async ({
  page = 1,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: policiesApi,
    query: {
      page,
      q,
      ...filters,
    },
  });
};

export const exportPoliciesService = async (filters?: Record<string, any>) => {
  return await getRequest({
    endPoint: policiesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
};

export const downloadPolicyService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: policiesApi,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
