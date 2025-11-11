import { format } from "date-fns";

export function formatTimeString(date: Date | null): string {
  if (!date || isNaN(date.getTime())) return "";
  return format(date, "h:mma").toUpperCase();
}
