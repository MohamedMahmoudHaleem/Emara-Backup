export const formatDateServer = (hired_at: any): Date | undefined => {
  if (!hired_at) return;

  if (typeof hired_at === "object" && hired_at.string) {
    return new Date(hired_at.string);
  }

  if (typeof hired_at === "string" && hired_at.match(/^\d{4}-\d{2}-\d{2}/)) {
    return new Date(hired_at);
  }

  if (hired_at instanceof Date) {
    return hired_at;
  }

  return;
};
