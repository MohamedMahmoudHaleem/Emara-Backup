import {
  type CreateFormFormValues,
  type FormDetailsResponse,
  type FormInputPayload,
  type FormInputResponse,
  type InputFormValue,
  type InputOptionFormValue,
  type InputTypeValue,
} from "../types/forms.type";

export const DEFAULT_DESCRIPTION = "";

/**
 * Descriptions used to be authored in a rich text editor, so saved records can
 * still hold markup. The field is plain text now, so strip it on the way in.
 */
export const stripHtml = (value?: string | null) =>
  (value ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li)>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
export const MAX_FILE_SIZE_DEFAULT = 1048576;

const apiToUiFileTypeMap: Record<string, string> = {
  word: "word",
  excel: "excel",
  pdf: "pdf",
  powerpoint: "powerpoint",
  video: "video",
  audio: "audio",
  image: "image",
};

const uiToApiFileTypeMap: Record<string, string> = Object.fromEntries(
  Object.entries(apiToUiFileTypeMap).map(([apiValue, uiValue]) => [
    uiValue,
    apiValue,
  ]),
);

const INPUT_ICONS_PATH = "/assets/images/icons/questionnaire";

export type InputTypeGroup = {
  title: string;
  items: Array<{
    value: InputTypeValue;
    label: string;
    icon: string;
  }>;
};

export const INPUT_TYPE_GROUPS: InputTypeGroup[] = [
  {
    title: "النص والإدخال",
    items: [
      {
        value: "text",
        label: "حقل إدخال",
        icon: `${INPUT_ICONS_PATH}/paragraph.svg`,
      },
      {
        value: "textarea",
        label: "فقرة",
        icon: `${INPUT_ICONS_PATH}/paragraph.svg`,
      },
      {
        value: "date",
        label: "التاريخ",
        icon: `${INPUT_ICONS_PATH}/date.svg`,
      },
      {
        value: "time",
        label: "الوقت",
        icon: `${INPUT_ICONS_PATH}/time.svg`,
      },
      {
        value: "file",
        label: "مرفقات",
        icon: `${INPUT_ICONS_PATH}/file-upload.svg`,
      },
    ],
  },
  {
    title: "الاختيار والخيارات",
    items: [
      {
        value: "select",
        label: "قائمة منسدلة",
        icon: `${INPUT_ICONS_PATH}/dropdown-list.svg`,
      },
      {
        value: "radio",
        label: "اختيار متعدد",
        icon: `${INPUT_ICONS_PATH}/multiple-choice.svg`,
      },
      {
        value: "checkbox",
        label: "مجموعة مربع الاختيار",
        icon: `${INPUT_ICONS_PATH}/checkboxes.svg`,
      },
    ],
  },
];

export const OPTION_BASED_INPUT_TYPES: InputTypeValue[] = [
  "radio",
  "checkbox",
  "select",
];

const inputTypeMetaByValue = new Map(
  INPUT_TYPE_GROUPS.flatMap((group) =>
    group.items.map((item) => [item.value, item] as const),
  ),
);

export const getInputTypeMeta = (value?: InputTypeValue) =>
  value ? inputTypeMetaByValue.get(value) : undefined;

export const convertApiFileTypeToUi = (value: string) =>
  apiToUiFileTypeMap[value] ?? value;

export const convertUiFileTypeToApi = (value: string) =>
  uiToApiFileTypeMap[value] ?? value;

export const mapApiFileTypesToUi = (types?: string[] | null) =>
  (types ?? [])
    .map((value) => convertApiFileTypeToUi(value))
    .filter((value): value is string => Boolean(value));

export const mapUiFileTypesToApi = (types: string[]) =>
  (types ?? [])
    .map((value) => convertUiFileTypeToApi(value))
    .filter((value): value is string => Boolean(value));

export const getDefaultFileSettings = () => ({
  allowSpecificTypes: false,
  allowedTypes: [] as string[],
  maxFiles: 1,
  maxFileSize: MAX_FILE_SIZE_DEFAULT,
});

export const getDefaultScaleSettings = () => ({
  from: 1,
  to: 5,
});

export const createDefaultInput = (type: InputTypeValue = "text"): InputFormValue => ({
  id: undefined,
  type,
  label: "",
  placeholder: "",
  is_required: false,
  options: OPTION_BASED_INPUT_TYPES.includes(type)
    ? [{ value: "" }, { value: "" }]
    : [],
  file_settings: getDefaultFileSettings(),
});

export const getFormDefaultValues = (): CreateFormFormValues => ({
  title: "",
  description: "",
  is_published: true,
  inputs: [createDefaultInput()],
});

const sanitizeOptions = (options: InputOptionFormValue[]) =>
  options
    .map((option) => option.value?.trim())
    .filter((value): value is string => Boolean(value));

export const mapInputsToPayload = (
  inputs: InputFormValue[],
): FormInputPayload[] =>
  inputs.map((input) => {
    const base: FormInputPayload = {
      title: input.label.trim(),
      type: input.type,
      is_required: Boolean(input.is_required),
    };

    if (typeof input.id === "number") {
      base.id = input.id;
    }

    // The paragraph body and the dropdown hint are both sent as `placeholder`.
    if (
      (input.type === "text" ||
        input.type === "textarea" ||
        input.type === "select") &&
      input.placeholder?.trim()
    ) {
      base.placeholder = input.placeholder.trim();
    }

    const optionValues = sanitizeOptions(input.options);

    if (input.type === "radio") {
      base.radio_options = optionValues;
    }

    if (input.type === "checkbox") {
      base.checkbox_options = optionValues;
    }

    if (input.type === "select") {
      base.select_options = optionValues;
    }

    if (input.type === "file") {
      const allowedFileTypes = input.file_settings.allowSpecificTypes
        ? mapUiFileTypesToApi(input.file_settings.allowedTypes)
        : [];

      base.file_options = {
        is_allow_types: Boolean(input.file_settings.allowSpecificTypes),
        types: allowedFileTypes,
        max_files: Number(input.file_settings.maxFiles),
        max_file_size: Number(input.file_settings.maxFileSize),
      };
    }

    return base;
  });

export const mapInputResponseToFormValue = (
  input: FormInputResponse,
): InputFormValue => {
  const inputType = (input.type?.value ?? "text") as InputTypeValue;

  const optionsSource =
    input.radio_options ?? input.checkbox_options ?? input.select_options ?? [];

  const options = OPTION_BASED_INPUT_TYPES.includes(inputType)
    ? optionsSource.map((value) => ({ value: value ?? "" }))
    : [];

  const defaultFileSettings = getDefaultFileSettings();
  const fileSettings =
    inputType === "file"
      ? {
          allowSpecificTypes: Boolean(input.file_options?.is_allow_types),
          allowedTypes: input.file_options?.is_allow_types
            ? mapApiFileTypesToUi(input.file_options?.types)
            : [],
          maxFiles: Number(input.file_options?.max_files ?? 1),
          maxFileSize: Number(
            input.file_options?.max_file_size ?? MAX_FILE_SIZE_DEFAULT,
          ),
        }
      : defaultFileSettings;

  return {
    id: input.id,
    type: inputType,
    label: input.title ?? "",
    // Paragraph bodies used to be saved as `description`, so fall back to it
    // for records created before the switch to `placeholder`.
    placeholder:
      input.placeholder ??
      (inputType === "text" ? stripHtml(input.description) : ""),
    is_required: Boolean(input.is_required),
    options,
    file_settings: fileSettings,
  };
};

export const mapFormDetailsToFormValues = (
  form: FormDetailsResponse,
): CreateFormFormValues => {
  const inputs = form.inputs?.length
    ? form.inputs.map(mapInputResponseToFormValue)
    : [createDefaultInput()];

  return {
    title: form.title ?? "",
    description: stripHtml(form.description) || DEFAULT_DESCRIPTION,
    inputs,
    is_published: Boolean(form.is_published),
  };
};
