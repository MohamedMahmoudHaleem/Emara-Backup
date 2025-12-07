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
  reminder?: "30" | "60" | "90" | "120" | "180";
  status: Option & { value: "todo" | "upcoming" | "done" };
  type?: Option;
  duration?: Option;
  location?: string;
  [key: string]: any;
}

export interface IMeetingForm {
  id: number;
  title: string;
  description?: string;
  scheduled_at: {
    date: Date;
    time: Date;
  };
  reminder?: number;
  type: string;
  duration?: number;
  location?: string;
  link?: string;
  user_ids: number[];
  [key: string]: any;
}
