import { TCalendarType } from "@/Components/DateInput";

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

export type InputLimitsFormValue = {
  min: number;
  max: number;
};

export type InputDateSettingsFormValue = {
  /** `Y-m-d` string, as the API expects. */
  min: string;
  max: string;
  calendarType: TCalendarType;
};

export type InputTimeSettingsFormValue = {
  time: string;
};

export type InputFormValue = {
  id?: number;
  type: InputTypeValue;
  label: string;
  placeholder?: string;
  is_required: boolean;
  /** Capability-owned data. */
  options: InputOptionFormValue[];
  limits: InputLimitsFormValue;
  file_settings: InputFileSettingsFormValue;
  date_settings: InputDateSettingsFormValue;
  time_settings: InputTimeSettingsFormValue;
};

export type CreateFormFormValues = {
  title: string;
  description: string;
  inputs: InputFormValue[];
  is_published: boolean;
};

/**
 * The API `metadata` object. Fields are type-specific: `min`/`max` are lengths
 * for text/textarea and dates (`Y-m-d`) for date; the rest map to their types.
 */
export type FormInputMetadata = {
  min?: number | string;
  max?: number | string;
  allow_types?: boolean;
  types?: string[];
  max_files?: number;
  max_file_size?: number;
  options?: string[];
  calendar_type?: TCalendarType;
  time?: string;
};

export type FormInputPayload = {
  type: InputTypeValue;
  label: string;
  placeholder?: string;
  is_required: boolean;
  /** Provide only to update an existing input (edit mode). */
  id?: number;
  metadata?: FormInputMetadata;
};

export type CreateFormPayload = {
  title: string;
  description: string;
  inputs: FormInputPayload[];
  is_published: boolean;
};

export type FormTypeResponse = {
  value: InputTypeValue;
  label: string;
};

export type FormInputResponse = {
  id: number;
  type: FormTypeResponse;
  label: string;
  placeholder?: string | null;
  is_required: boolean;
  metadata?: FormInputMetadata | null;
};

export type FormDetailsResponse = {
  id: number;
  title: string;
  description: string;
  is_published: boolean;
  published_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
  abilities?: {
    view: boolean;
    update: boolean;
    delete: boolean;
  };
  inputs: FormInputResponse[];
};

export type FormDetailsApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: FormDetailsResponse;
};
