import { IDateTime } from "@/types/dateTime.type";

export type TWebExAppMeetingRequest = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  title?: string;
  status?: {
    label: string;
    value: string;
  };
  meeting_at?: IDateTime;
  created_at?: IDateTime;
  actions?: {
    is_viewable: boolean;
    is_editable: boolean;
    is_deletable: boolean;
  };
  date?: string;
  time: string;
};
export type TWebExAppRequestForm = {
  title: string;
  meeting_at: {
    time: Date;
    date: Date;
  };
};
