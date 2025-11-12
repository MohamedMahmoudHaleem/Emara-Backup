export const formatDateServer = (hired_at: any): string => {
  if (!hired_at) return "";

  if (typeof hired_at === "object" && hired_at.string) {
    return hired_at.string.split(" ")[0];
  }

  if (typeof hired_at === "string" && hired_at.match(/^\d{4}-\d{2}-\d{2}/)) {
    return hired_at.split(" ")[0];
  }

  if (hired_at instanceof Date) {
    return hired_at.toISOString().split("T")[0];
  }

  return "";
};
