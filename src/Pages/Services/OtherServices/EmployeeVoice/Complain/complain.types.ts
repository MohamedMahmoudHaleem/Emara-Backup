export type ComplaintActions = {
  is_viewable?: boolean;
  is_editable?: boolean;
  is_deletable?: boolean;
};

export type ComplaintMeta = {
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
};

export type ComplaintDateInfo = {
  timestamp: number;
  string: string;
  human: string;
  date: string;
  time: string;
};

export type ComplaintDictionary = {
  value: string;
  label: string;
};

import { type IAttachment } from "@/types/attachment.type";

export type ComplaintRecord = {
  id: number;
  title: string;
  type?: ComplaintDictionary;
  status?: ComplaintDictionary;
  priority?: ComplaintDictionary;
  description?: string;
  created_at?: ComplaintDateInfo;
  actions?: ComplaintActions;
};

export type ComplaintsCounts = {
  total?: number;
  under_review?: number;
  completed?: number;
  rejected?: number;
};

export type ComplaintsIndexResponse = {
  success: boolean;
  code: number;
  message: string;
  data: { complaints: ComplaintRecord[]; counts?: ComplaintsCounts };
  meta: ComplaintMeta;
};

export type CreateComplaintFormValues = {
  title: string;
  type: string;
  priority: string;
  description: string;
  attachments: Array<File | IAttachment> | null;
  deletedAttachmentIds: number[];
};

export type ComplaintDetails = ComplaintRecord & {
  attachments?: IAttachment[] | null;
};

export type ComplaintDetailsResponse = {
  success: boolean;
  code: number;
  message: string;
  data: ComplaintDetails;
};

