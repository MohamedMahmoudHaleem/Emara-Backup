export type TWorkCardRequest = {
  id?: string;
  employee_name?: string;
  employee_number?: string;
  requestNumber?: string;
  job_title?: string;
  hired_at?:
    | {
        timestamp: number;
        string: string;
        human: string;
      }
    | string
    | Date
    | null;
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
  hired_at?: string;
  type?: string;
  status?: string;
  description?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};


