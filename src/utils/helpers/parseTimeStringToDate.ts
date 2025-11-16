import { parse } from "date-fns";

export function parseTimeStringToDate(timeStr?: string): Date | undefined {
  if (!timeStr) return;
  const normalized = timeStr.replace(/(AM|PM)$/i, " $1");
  return parse(normalized, "h:mm aa", new Date());
}
