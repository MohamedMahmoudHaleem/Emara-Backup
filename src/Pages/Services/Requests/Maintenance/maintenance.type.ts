export type TMaintenanceRequest = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: { label: string; value: string };
  type?: { label: string; value: string };
  level?: { label: string; value: string };
  description?: string;
  attachments?: File[] | null;
  created_at?: { human: string };
};

export type TMaintenanceRequestForm = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  type?: string;
  level?: string;
  description?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
