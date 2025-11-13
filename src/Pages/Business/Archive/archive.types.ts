import type { IAttachment } from "@/types/attachment.type";

export type TArchiveRequest = {
  id?: string | number;
  file_name?: string;
  type?: { label: string; value: string };
  status?: { label: string; value: string };
  archived_at?:
    | {
        timestamp: number;
        string: string;
        human: string;
        date: string;
        time: string;
      }
    | string
    | Date
    | null;
  description?: string;
  attachment?: IAttachment;
  size?: {
    bytes?: number;
    kilobytes?: number;
    megabytes?: number;
    gigabytes?: number;
    human?: string;
  };
  actions?: {
    is_viewable?: boolean;
    is_deletable?: boolean;
  };
  created_at?: { human: string };
};

export type TArchiveRequestForm = {
  id?: string | number;
  file_name?: string;
  type?: string;
  status?: string;
  archived_at?: string;
  description?: string;
  attachment?: File | IAttachment | null;
  deleted_attachment_ids?: number[] | null;
};
