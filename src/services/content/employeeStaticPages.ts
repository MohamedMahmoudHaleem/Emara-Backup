import { getRequest } from "@/utils/connection/network";

const employeeStaticPagesAPI = "employee/static-pages";

/**
 * Published static pages used to build the sidebar links.
 * The endpoint is paginated, so the maximum page size is requested.
 */
export const getEmployeeStaticPagesSidebarService = async () => {
  return await getRequest({
    endPoint: employeeStaticPagesAPI,
    query: { per_page: 100 },
  });
};

export const showEmployeeStaticPageService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: employeeStaticPagesAPI,
    params: id,
  });
  return data;
};
