export type InquiryActions = {
  is_viewable?: boolean;
  is_editable?: boolean;
  is_deletable?: boolean;
};

export type InquiryMeta = {
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
};

export type InquiryDateInfo = {
  timestamp: number;
  string: string;
  human: string;
  date: string;
  time: string;
};

export type InquiryDictionary = {
  value: string;
  label: string;
};

export type InquiryRecord = {
  id: number;
  title: string;
  type?: InquiryDictionary;
  status?: InquiryDictionary;
  description?: string;
  created_at?: InquiryDateInfo;
  actions?: InquiryActions;
};

export type InquiriesCounts = {
  total?: number;
  under_review?: number;
  completed?: number;
  rejected?: number;
};

export type InquiriesIndexResponse = {
  success: boolean;
  code: number;
  message: string;
  data: { inquiries: InquiryRecord[]; counts?: InquiriesCounts };
  meta: InquiryMeta;
};

export type CreateInquiryFormValues = {
  title: string;
  type: string;
  description: string;
};

export type InquiryDetails = InquiryRecord;

export type InquiryDetailsResponse = {
  success: boolean;
  code: number;
  message: string;
  data: InquiryDetails;
};

