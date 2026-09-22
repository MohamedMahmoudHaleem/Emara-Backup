export interface IForm {
  id: number;
  title: string;
  description: string;
  created_at: { human: string };
  status: { label: string; value: string };
  actions: {
    is_viewable: boolean;
    is_editable: boolean;
    is_deletable: boolean;
  };
}

export type InputTypeValue =
  | "text"
  | "textarea"
  | "file"
  | "select"
  | "radio"
  | "checkbox"
  | "date"
  | "time";

export type InputOptionFormValue = {
  value: string;
};

export type InputFileSettingsFormValue = {
  allowSpecificTypes: boolean;
  allowedTypes: string[];
  maxFiles: number;
  maxFileSize: number;
};

export type InputScaleSettingsFormValue = {
  from: number;
  to: number;
};

export type InputFormValue = {
  id?: number;
  type: InputTypeValue;
  label: string;
  placeholder?: string;
  is_required: boolean;
  options: InputOptionFormValue[];
  file_settings: InputFileSettingsFormValue;
};

export type CreateFormFormValues = {
  title: string;
  description: string;
  inputs: InputFormValue[];
  is_published: boolean;
};

export type FormInputPayload = {
  label: string;
  type: InputTypeValue;
  is_required: boolean;
  id?: number;
  placeholder?: string;
  radio_options?: string[];
  checkbox_options?: string[];
  select_options?: string[];
  file_options?: {
    is_allow_types: boolean;
    types: string[];
    max_files: number;
    max_file_size: number;
  };
};

export type CreateFormPayload = {
  title: string;
  description: string;
  inputs: FormInputPayload[];
  deleted_input_ids?: number[] | null;
  is_published: boolean;
};

export type FormLinearScaleOptionsResponse = {
  from: string | number;
  to: string | number;
};

export type FormFileUploadOptionsResponse = {
  is_allow_types: boolean;
  types: string[];
  max_files: number;
  max_file_size: number;
};

export type FormTypeResponse = {
  value: InputTypeValue;
  label: string;
};

export type FormInputResponse = {
  id: number;
  title: string;
  type: FormTypeResponse;
  description?: string | null;
  placeholder?: string | null;
  is_required: boolean;
  radio_options?: string[];
  checkbox_options?: string[];
  select_options?: string[];
  text_options?: string | null;
  textarea_options?: string | null;
  file_options?: FormFileUploadOptionsResponse;
};

export type FormDetailsResponse = {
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
  inputs: FormInputResponse[];
  is_published: boolean;
};

export type FormDetailsApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: FormDetailsResponse;
};
