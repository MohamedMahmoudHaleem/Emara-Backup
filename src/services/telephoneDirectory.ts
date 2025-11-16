import { getRequest } from "@/utils/connection/network";

const telephoneDirectoryApi = "contacts";

// Get All Employees (Paginated)
export const getTelephoneDirectoryService = async ({ page }: { page: number }) => {
  const response = await getRequest({
    endPoint: telephoneDirectoryApi,
    query: { page },
  });

  return {
    counts: response?.data?.counts ?? {},
    contacts: response?.data?.contacts ?? [],
    meta: response?.meta ?? {},
  };
};

// Get Single Employee Details
export const getTelephoneDirectoryDetailsService = async (id: number | string) => {
  const response = await getRequest({
    endPoint: `${telephoneDirectoryApi}/${id}`,
  });

  return response?.data ?? null;
};
