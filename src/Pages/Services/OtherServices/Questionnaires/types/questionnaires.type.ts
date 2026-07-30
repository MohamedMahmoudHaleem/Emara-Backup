export interface IQuestionnaire {
  id: number;
  title: string;
  description: string;
  created_at: { human: string };
  status: { label: string; value: string };
  actions: { is_viewable: boolean; is_editable: boolean; is_deletable: boolean };
}

export type QuestionTypeValue =
  | "paragraph"
  | "multiple_choice"
  | "checkboxes"
  | "dropdown_list"
  | "file_upload"
  | "linear_scale"
  | "date"
  | "time";

export type QuestionOptionFormValue = {
  value: string;
};

export type QuestionFileSettingsFormValue = {
  allowSpecificTypes: boolean;
  allowedTypes: string[];
  maxFiles: number;
  maxFileSize: number;
};

export type QuestionScaleSettingsFormValue = {
  from: number;
  to: number;
};

export type QuestionFormValue = {
  id?: number;
  type: QuestionTypeValue;
  question_name: string;
  placeholder?: string;
  is_required: boolean;
  options: QuestionOptionFormValue[];
  file_settings: QuestionFileSettingsFormValue;
  scale_settings: QuestionScaleSettingsFormValue;
};

export type CreateQuestionnaireFormValues = {
  questionnaire_name: string;
  description: string;
  questions: QuestionFormValue[];
};

export type QuestionnaireQuestionPayload = {
  title: string;
  type: QuestionTypeValue;
  is_required: boolean;
  id?: number;
  placeholder?: string;
  multiple_choice_options?: string[];
  checkboxes_options?: string[];
  dropdown_list_options?: string[];
  file_upload_options?: {
    is_allow_types: boolean;
    types: string[];
    max_files: number;
    max_file_size: number;
  };
  linear_scale_options?: {
    from: string;
    to: string;
  };
};

export type CreateQuestionnairePayload = {
  title: string;
  description: string;
  questions: QuestionnaireQuestionPayload[];
  deleted_question_ids?: number[] | null;
};

export type QuestionnaireLinearScaleOptionsResponse = {
  from: string | number;
  to: string | number;
};

export type QuestionnaireFileUploadOptionsResponse = {
  is_allow_types: boolean;
  types: string[];
  max_files: number;
  max_file_size: number;
};

export type QuestionnaireTypeResponse = {
  value: QuestionTypeValue;
  label: string;
};

export type QuestionnaireQuestionResponse = {
  id: number;
  title: string;
  type: QuestionnaireTypeResponse;
  description?: string | null;
  placeholder?: string | null;
  is_required: boolean;
  multiple_choice_options?: string[];
  checkboxes_options?: string[];
  dropdown_list_options?: string[];
  paragraph_options?: string | null;
  file_upload_options?: QuestionnaireFileUploadOptionsResponse;
  linear_scale_options?: QuestionnaireLinearScaleOptionsResponse;
};

export type QuestionnaireDetailsResponse = {
  id: number;
  title: string;
  description: string;
  status: { label: string; value: string };
  created_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
  questions: QuestionnaireQuestionResponse[];
};

export type QuestionnaireDetailsApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: QuestionnaireDetailsResponse;
};
