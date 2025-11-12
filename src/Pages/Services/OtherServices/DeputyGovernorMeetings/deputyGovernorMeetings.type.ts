export type TDeputyGovernorMeetingRequest = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  employee_name?: string;
  employee_number?: string;
  job_title?: string;
  hired_at?: {
    timestamp: number;
    string: string;
    human: string;
  };

  location?: string;
  phone?: string;
  interview_topic?: string;
  interview_reason?: string;
  interview_started_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };

  interview_ended_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };

  status?: {
    value: string;
    label: string;
  };
  attachments?: File[] | null;
  created_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
};
export type TDeputyGovernorMeetingRequestForm = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  employee_name?: string;
  employee_number?: string;
  job_title?: string;
  location?: string;
  phone?: string;
  interview_topic?: string;
  interview_reason: string;
  interview_started_at: {
    date: Date;
    time: Date;
  };
  interview_ended_at: {
    date: Date;
    time: Date;
  };
  // hired_at?: {
  //   timestamp: number;
  //   string: Date;
  //   human: Date;
  // };
  hired_at?: Date;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
