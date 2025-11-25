import { getRequest } from "@/utils/connection/network";

const telephoneDirectoryApi = "contacts";

export const getTelephoneDirectoryService = async ({
  page,
  q,
  filters,

}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;

}) => {
  const { data, meta } = await getRequest({
    endPoint: telephoneDirectoryApi,
    query: { page,q, ...filters },
  });

  return {
    counts: data?.counts ?? {},
    contacts: data?.contacts ?? [],
    meta: meta ?? {},
  };
};

export const exportTelephoneDirectoryService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: telephoneDirectoryApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};

export const getTelephoneDirectoryDetailsService = async (
  id?: number | string
) => {
  const { data } = await getRequest({
    endPoint: telephoneDirectoryApi,
    params: id,
  });

  return data ?? null;
};
