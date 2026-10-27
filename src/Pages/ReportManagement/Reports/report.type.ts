import { IDateTime } from "@/types/dateTime.type";

type TEnum<T extends string = string> = { value: T; label: string };

export type TReportFrequency = "daily" | "weekly" | "monthly" | "yearly";

export interface IReportSchedule {
  frequency: TEnum<TReportFrequency>;
  week_day: TEnum | null;
  month_day: number | null;
  time: string;
  recipients: string[];
  next_run_at: IDateTime | null;
}

export interface IReport {
  id: number;
  title: string;
  description: string | null;
  date_from: string;
  date_to: string;
  export_format: TEnum;
  is_scheduled: boolean;
  schedule: IReportSchedule | null;
  last_run_at: IDateTime | null;
  created_at: string;
  creator: string;
  department: string | null;
  my_permission: string;
  // the show response only
  offering?: { id: number; title: string } | null;
  beneficiaries?: { id: number; name: string; avatar?: { url: string } }[];
  // not returned yet, used when the backend adds them
  department_id?: number;
  statuses?: (string | TEnum)[];
  columns?: (string | { key: string })[];
  is_custom_template?: boolean;
  abilities?: {
    view: boolean;
    update: boolean;
    delete: boolean;
    download: boolean;
    share: boolean;
  };
}

export interface IReportsCounts {
  total: number;
  scheduled: number;
  custom_templates: number;
  shared_with_me: number;
}

export interface IReportShare {
  id: number;
  user: { id: number; name: string; avatar?: { url: string } | null };
  permission: TEnum;
  shared_at: IDateTime;
}

export interface IReportColumn {
  key: string;
  label: string;
  type: TEnum;
  /** the offering form inputs */
  is_dynamic: boolean;
}
