/**
 * Parses a `Y-m-d` date string into the local start of that day,
 * so the date picker keeps the same calendar day the API returned.
 */
export const toLocalStartOfDay = (date?: string) => {
  if (!date) return undefined;
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return undefined;
  return new Date(year, month - 1, day);
};
