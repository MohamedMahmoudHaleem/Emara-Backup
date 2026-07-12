export type TWorkCardRequest = {
  id?: string;
  requestNumber?: string;
  type?: { label: string; value: string };
  status?: { label: string; value: string };
  description?: string;
  attachments?: File[] | null;
  created_at?: { human: string };
};

export type TWorkCardRequestForm = {
  id?: string;
  requestNumber?: string;
  type?: string;
  status?: string;
  description?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
