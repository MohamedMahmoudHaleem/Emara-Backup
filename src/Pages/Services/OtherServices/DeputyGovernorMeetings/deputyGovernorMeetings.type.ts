export type TDeputyGovernorMeetingRequest = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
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
  interview_topic?: string;
  interview_reason: string;
  interview_started_at: Date;
  interview_ended_at: Date;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
