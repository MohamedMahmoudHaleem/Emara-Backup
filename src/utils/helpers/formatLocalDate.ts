import { IDateTime } from "@/types/dateTime.type";

type DateValue = Partial<IDateTime> | string | number | Date | null | undefined;

const LOCALE = "ar-SA";

const toDate = (value: DateValue): Date | undefined => {
  if (value === null || value === undefined || value === "") return;

  const raw =
    typeof value === "object" && !(value instanceof Date)
      ? (value.string ?? value.date)
      : value;
  if (!raw) return;

  const date = raw instanceof Date ? raw : new Date(raw);
  return isNaN(date.getTime()) ? undefined : date;
};

export const formatLocalDate = (value: DateValue): string | undefined =>
  toDate(value)?.toLocaleDateString(LOCALE);

export const formatLocalTime = (value: DateValue): string | undefined =>
  toDate(value)?.toLocaleTimeString(LOCALE, {
    hour: "numeric",
    minute: "2-digit",
  });

export const formatLocalDateTime = (value: DateValue): string | undefined => {
  const date = formatLocalDate(value);
  const time = formatLocalTime(value);
  return date && time ? `${date} - ${time}` : undefined;
};
