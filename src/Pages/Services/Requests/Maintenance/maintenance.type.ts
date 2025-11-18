import { IDateTime } from "@/types/dateTime.type";

export type TMaintenanceRequest = {
  id?: string;
  employee_name?: string;
  employee_number?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: { label: string; value: string };
  job_title?: string;
  hired_at?: IDateTime;
  location?: string;
  phone?: string;
  type?: { label: string; value: string };
  level?: { label: string; value: string };
  description?: string;
  attachments?: File[] | null;
  created_at?: { human: string };
};

export type TMaintenanceRequestForm = {
  id?: string;
  employee_name?: string;
  employee_number?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  job_title?: string;
  hired_at?: Date;
  location?: string;
  phone?: string;
  type?: string;
  level?: string;
  description?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
