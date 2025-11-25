import { IDateTime } from "@/types/dateTime.type";

export interface Option {
  value: string;
  label: string;
}

export interface Meeting {
  id: number;
  title: string;
  description?: string;
  scheduled_at: IDateTime;
  reminder?: Option;
  status: Option & { value: "todo" | "upcoming" | "done" };
  type?: Option;
  duration?: Option;
  location?: string;
  [key: string]: any;
}
