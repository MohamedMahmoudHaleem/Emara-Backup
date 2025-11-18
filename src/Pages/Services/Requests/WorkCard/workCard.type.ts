import { IDateTime } from "@/types/dateTime.type";

export type TWorkCardRequest = {
  id?: string;
  employee_name?: string;
  employee_number?: string;
  requestNumber?: string;
  job_title?: string;
  hired_at?: IDateTime;
  type?: { label: string; value: string };
  status?: { label: string; value: string };
  description?: string;
  attachments?: File[] | null;
  created_at?: { human: string };
};

export type TWorkCardRequestForm = {
  id?: string;
  employee_name?: string;
  employee_number?: string;
  requestNumber?: string;
  job_title?: string;
  hired_at?: Date;
  type?: string;
  status?: string;
  description?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
