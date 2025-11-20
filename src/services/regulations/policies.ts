import { getRequest } from "@/utils/connection/network";

const policiesApi = "regulations/policies";

export const getPoliciesService = async ({
  page = 1,
  q,
}: {
  page?: number;
  q?: string;
}) => {
  return await getRequest({
    endPoint: policiesApi,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  });
};

export const exportPoliciesService = async () => {
  return await getRequest({
    endPoint: policiesApi,
    params: "export",
    options: { responseType: "blob" },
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
