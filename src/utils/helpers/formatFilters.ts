import { format } from "date-fns";

export const formatFilters = (filters?: Record<string, any>) => {
  if (!filters) return;

  const formattedFilters: Record<string, any> = {};
  Object.entries(filters).forEach(([key, value]) => {
    if (value instanceof Date) {
      formattedFilters[key] = format(value, "yyyy-MM-dd HH:mm:ss");
    } else if (typeof value === "boolean") {
      formattedFilters[key] = value ? "1" : "0";
    } else if (value !== undefined) {
      formattedFilters[key] = value;
    }
  });
  return formattedFilters;
};
