export type TTechnicalSupportForm = {
  id?: string;
  type?: string;
  level?: string;
  description?: string;
  attachments?: File[] | null;
  deleted_attachment_ids?: number[] | null;
};
