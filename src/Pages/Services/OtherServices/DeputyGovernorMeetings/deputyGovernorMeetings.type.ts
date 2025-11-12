export type TDeputyGovernorMeetingRequest = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  employee_name?: string;
  employee_number?: string;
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
  location?: string;
  phone?: string;
  interview_started_date?: string;
  interview_ended_date?: string;
  attachments?: File[] | null;
};
export type TDeputyGovernorMeetingRequestForm = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  employee_name?: string;
  employee_number?: string;
  job_title?: string;
  hired_at?: string;
  location?: string;
  phone?: string;
  interview_started_date?: string;
  interview_ended_date?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
