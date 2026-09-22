import {
  type CreateFormFormValues,
  type FormDetailsResponse,
  type FormInputPayload,
  type FormInputResponse,
  type InputFormValue,
  type InputOptionFormValue,
  type InputTypeValue,
} from "../types/forms.type";

import {
  createDefaultInput,
  getDefaultFileSettings,
  getInputType,
  MAX_FILE_SIZE_DEFAULT,
} from "./input-types";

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
    const definition = getInputType(input.type);

    const base: FormInputPayload = {
      label: input.label.trim(),
      type: input.type,
      is_required: Boolean(input.is_required),
    };

    if (typeof input.id === "number") {
      base.id = input.id;
    }

    // The paragraph body and the dropdown hint are both sent as `placeholder`.
    if (definition?.placeholder && input.placeholder?.trim()) {
      base.placeholder = input.placeholder.trim();
    }

    if (definition?.optionsKey) {
      base[definition.optionsKey] = sanitizeOptions(input.options);
    }

    if (definition?.file) {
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
  const definition = getInputType(inputType);

  const options =
    definition?.optionsKey && Array.isArray(input[definition.optionsKey])
      ? (input[definition.optionsKey] ?? []).map((value) => ({
          value: value ?? "",
        }))
      : [];

  const fileSettings = definition?.file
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
    : getDefaultFileSettings();

  return {
    id: input.id,
    type: inputType,
    label: input.title ?? "",
    // Paragraph bodies used to be saved as `description`, so fall back to it
    // for records created before the switch to `placeholder`.
    placeholder:
      input.placeholder ??
      (definition?.placeholder?.fromDescription
        ? stripHtml(input.description)
        : ""),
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
