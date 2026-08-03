import { type IAttachment } from "@/types/attachment.type";

export type SuggestionActions = {
  is_viewable?: boolean;
  is_editable?: boolean;
  is_deletable?: boolean;
};

export type SuggestionMeta = {
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
};

export type SuggestionDateInfo = {
  timestamp: number;
  string: string;
  human: string;
  date: string;
  time: string;
};

export type SuggestionDictionary = {
  value: string;
  label: string;
};

export type SuggestionRecord = {
  id: number;
  title: string;
  type?: SuggestionDictionary;
  status?: SuggestionDictionary;
  description?: string;
  impact?: string;
  created_at?: SuggestionDateInfo;
  actions?: SuggestionActions;
};

export type SuggestionsCounts = {
  total?: number;
  under_review?: number;
  completed?: number;
  rejected?: number;
};

export type SuggestionsIndexResponse = {
  success: boolean;
  code: number;
  message: string;
  data: { suggestions: SuggestionRecord[]; counts?: SuggestionsCounts };
  meta: SuggestionMeta;
};

export type CreateSuggestionFormValues = {
  title: string;
  type: string;
  description: string;
  impact: string;
  attachments: Array<File | IAttachment> | null;
  deletedAttachmentIds: number[];
};

export type SuggestionDetails = SuggestionRecord & {
  priority?: SuggestionDictionary;
  attachments?: IAttachment[] | null;
};

export type SuggestionDetailsResponse = {
  success: boolean;
  code: number;
  message: string;
  data: SuggestionDetails;
};

