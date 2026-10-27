import { TObject } from "@/utils/connection/network";
import { endOfDay, format, startOfDay } from "date-fns";
import { IReport } from "../report.type";

const ARABIC_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const normalizeDigits = (text: string) =>
  text.replace(/[٠-٩]/g, (digit) => `${"٠١٢٣٤٥٦٧٨٩".indexOf(digit)}`);

/**
 * the show response sends the dates for display, e.g. "27 أكتوبر 2026",
 * also accepts an ISO date in case the backend sends one
 */
export const parseReportDate = (value?: string | null) => {
  if (!value) return undefined;

  const iso = new Date(value);
  if (!Number.isNaN(iso.getTime()) && /\d{4}-\d{2}-\d{2}/.test(value))
    return iso;

  const [day, month, year] = normalizeDigits(value).trim().split(/\s+/);
  const monthIndex = ARABIC_MONTHS.indexOf(month?.replace("إ", "أ"));
  if (monthIndex === -1 || !day || !year) return undefined;

  return new Date(Number(year), monthIndex, Number(day));
};

// "01:00" -> a date today at that time, for the time picker
const parseTime = (time?: string) => {
  if (!time) return undefined;
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours || 0, minutes || 0, 0, 0);
  return date;
};

const toValues = (items?: (string | { value?: string; key?: string })[]) =>
  items?.map((item) =>
    typeof item === "string" ? item : (item.value ?? item.key ?? ""),
  ) ?? [];

/** the show response as form values */
export const reportToFormValues = (
  report: IReport,
  departmentsOptions: { label: string; value: number }[],
) => ({
  title: report.title,
  description: report.description ?? "",
  // the response has the department name only
  department_id:
    report.department_id ??
    departmentsOptions.find((option) => option.label === report.department)
      ?.value,
  offering_id: report.offering?.id,
  beneficiary_ids: report.beneficiaries?.map((user) => user.id) ?? [],
  date_from: parseReportDate(report.date_from),
  date_to: parseReportDate(report.date_to),
  statuses: toValues(report.statuses),
  columns: toValues(report.columns),
  export_format: report.export_format?.value,
  is_custom_template: !!report.is_custom_template,
  is_scheduled: !!report.is_scheduled,
  schedule: {
    frequency: report.schedule?.frequency?.value,
    week_day: report.schedule?.week_day?.value,
    month_day: report.schedule?.month_day ?? undefined,
    time: parseTime(report.schedule?.time),
    recipients: report.schedule?.recipients ?? [],
  },
});

const toDateTime = (date: Date) => format(date, "yyyy-MM-dd HH:mm:ss");

/** the form values as the create / update body */
export const formValuesToBody = (data: TObject) => {
  const schedule = data.schedule ?? {};

  return {
    title: data.title,
    description: data.description || null,
    department_id: data.department_id,
    offering_id: data.offering_id,
    beneficiary_ids: data.beneficiary_ids,
    date_from: toDateTime(startOfDay(data.date_from)),
    date_to: toDateTime(endOfDay(data.date_to)),
    statuses: data.statuses,
    columns: data.columns,
    export_format: data.export_format,
    is_custom_template: !!data.is_custom_template,
    is_scheduled: !!data.is_scheduled,
    ...(data.is_scheduled && {
      schedule: {
        frequency: schedule.frequency,
        ...(schedule.frequency === "weekly" && { week_day: schedule.week_day }),
        ...(schedule.frequency === "monthly" && {
          month_day: schedule.month_day,
        }),
        time: format(schedule.time, "HH:mm"),
        recipients: schedule.recipients ?? [],
      },
    }),
  };
};
