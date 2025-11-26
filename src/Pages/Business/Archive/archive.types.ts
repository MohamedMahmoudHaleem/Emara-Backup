import type { IAttachment } from "@/types/attachment.type";

// Archive type enum values
export type ArchiveTypeValue =
  | "annual_reports"
  | "policies"
  | "financial"
  | "contracts"
  | "administrative_decisions"
  | "other";

export type ArchiveStatusValue = "archived" | "unarchived";

// Display type for archive data (GET response)
export type TArchiveRequest = {
  id?: number;
  file_name?: string;
  type?: {
    value: ArchiveTypeValue;
    label: string;
  };
  status?: {
    value: ArchiveStatusValue;
    label: string;
  };
  archived_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
  description?: string;
  attachment?: {
    id: number;
    file_name: string;
    name: string;
    extension: string;
    mime_type: string;
    url: string;
  };
  size?: {
    bytes: number;
    kilobytes: number;
    megabytes: number;
    gigabytes: number;
    human: string;
  };
  actions?: {
    is_viewable: boolean;
    is_deletable: boolean;
  };
};

// Form type for create/update mutations
export type TArchiveRequestForm = {
  id?: number;
  file_name: string;
  type: ArchiveTypeValue;
  status: ArchiveStatusValue;
  archived_at: string;
  description?: string;
  attachment: File | IAttachment | null;
  deleted_attachment_ids?: number[] | null;
};

// List response types
export interface ArchiveListResponse {
  success?: boolean;
  code?: number;
  message?: string;
  data?: {
    counts?: {
      total: number;
      archived: number;
      unarchived: number;
      [key: string]: number;
    };
    archives?: TArchiveRequest[];
  };
  links?: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta?: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      page: number | null;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface ArchiveListQuery {
  page?: number;
  search?: string;
  perPage?: number;
  status?: ArchiveStatusValue;
  q?: string;
  filters?: Record<string, any>;

}
