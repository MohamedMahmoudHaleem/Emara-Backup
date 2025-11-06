import { getRequest } from "@/utils/connection/network";

const ENDPOINTS = {
  salaries: "salaries",
  salaryDetails: "salaries",
};

// 🔹 جلب قائمة المرتبات (مع pagination)
export const getSalariesService = async ({ page }: { page: number }) => {
  const data = await getRequest({
    endPoint: ENDPOINTS.salaries,
    query: { page },
  });
  return data;
};

// 🔹 جلب تفاصيل مرتب واحد بناءً على الـ id
export const getSalaryDetailsService = async (id: number) => {
  const data = await getRequest({
    endPoint: `${ENDPOINTS.salaryDetails}/${id}`,
  });
  return data;
};
