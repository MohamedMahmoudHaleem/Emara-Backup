import {
  type CreateQuestionnaireFormValues,
  type QuestionFormValue,
  type QuestionnaireDetailsResponse,
  type QuestionnaireQuestionPayload,
  type QuestionnaireQuestionResponse,
  type QuestionOptionFormValue,
  type QuestionTypeValue,
} from "../types/questionnaires.type";

export const DEFAULT_DESCRIPTION = "<p >الوصف العام للإستبيان</p>";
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
  ])
);

export const QUESTION_TYPES: Array<{
  value: QuestionTypeValue;
  label: string;
}> = [
  { value: "paragraph", label: "فقرة" },
  { value: "multiple_choice", label: "إختيارات متعددة" },
  { value: "checkboxes", label: "مربعات الإختيار" },
  { value: "dropdown_list", label: "قائمة منسدلة" },
  { value: "date", label: "تاريخ" },
  { value: "time", label: "وقت" },
  { value: "file_upload", label: "رفع ملف" },
  { value: "linear_scale", label: "مقياس خطي" },
];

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

export const createDefaultQuestion = (): QuestionFormValue => ({
  id: undefined,
  type: "paragraph",
  question_name: "",
  is_required: false,
  options: [],
  file_settings: getDefaultFileSettings(),
  scale_settings: getDefaultScaleSettings(),
});

export const getFormDefaultValues = (): CreateQuestionnaireFormValues => ({
  questionnaire_name: "",
  description: "",
  questions: [createDefaultQuestion()],
});

const sanitizeOptions = (options: QuestionOptionFormValue[]) =>
  options
    .map((option) => option.value?.trim())
    .filter((value): value is string => Boolean(value));

export const mapQuestionsToPayload = (
  questions: QuestionFormValue[]
): QuestionnaireQuestionPayload[] =>
  questions.map((question) => {
    const base: QuestionnaireQuestionPayload = {
      title: question.question_name.trim(),
      type: question.type,
      is_required: Boolean(question.is_required),
    };

    if (typeof question.id === "number") {
      base.id = question.id;
    }

    const optionValues = sanitizeOptions(question.options);

    if (question.type === "multiple_choice") {
      base.multiple_choice_options = optionValues;
    }

    if (question.type === "checkboxes") {
      base.checkboxes_options = optionValues;
    }

    if (question.type === "dropdown_list") {
      base.dropdown_list_options = optionValues;
    }

    if (question.type === "file_upload") {
      const allowedFileTypes = question.file_settings.allowSpecificTypes
        ? mapUiFileTypesToApi(question.file_settings.allowedTypes)
        : [];

      base.file_upload_options = {
        is_allow_types: Boolean(question.file_settings.allowSpecificTypes),
        types: allowedFileTypes,
        max_files: Number(question.file_settings.maxFiles),
        max_file_size: Number(question.file_settings.maxFileSize),
      };
    }

    if (question.type === "linear_scale") {
      base.linear_scale_options = {
        from: question.scale_settings.from.toString(),
        to: question.scale_settings.to.toString(),
      };
    }

    return base;
  });

export const mapQuestionResponseToFormValue = (
  question: QuestionnaireQuestionResponse
): QuestionFormValue => {
  const questionType = (question.type?.value ??
    "paragraph") as QuestionTypeValue;

  const optionsSource =
    question.multiple_choice_options ??
    question.checkboxes_options ??
    question.dropdown_list_options ??
    [];

  const options = ["multiple_choice", "checkboxes", "dropdown_list"].includes(
    questionType
  )
    ? optionsSource.map((value) => ({ value: value ?? "" }))
    : [];

  const defaultFileSettings = getDefaultFileSettings();
  const fileSettings =
    questionType === "file_upload"
      ? {
          allowSpecificTypes: Boolean(
            question.file_upload_options?.is_allow_types
          ),
          allowedTypes: question.file_upload_options?.is_allow_types
            ? mapApiFileTypesToUi(question.file_upload_options?.types)
            : [],
          maxFiles: Number(question.file_upload_options?.max_files ?? 1),
          maxFileSize: Number(
            question.file_upload_options?.max_file_size ?? MAX_FILE_SIZE_DEFAULT
          ),
        }
      : defaultFileSettings;

  const defaultScaleSettings = getDefaultScaleSettings();
  const scaleSettings =
    questionType === "linear_scale"
      ? {
          from: Number(question.linear_scale_options?.from ?? 1),
          to: Number(question.linear_scale_options?.to ?? 5),
        }
      : defaultScaleSettings;

  return {
    id: question.id,
    type: questionType,
    question_name: question.title ?? "",
    is_required: Boolean(question.is_required),
    options,
    file_settings: fileSettings,
    scale_settings: scaleSettings,
  };
};

export const mapQuestionnaireDetailsToFormValues = (
  questionnaire: QuestionnaireDetailsResponse
): CreateQuestionnaireFormValues => {
  const questions = questionnaire.questions?.length
    ? questionnaire.questions.map(mapQuestionResponseToFormValue)
    : [createDefaultQuestion()];

  return {
    questionnaire_name: questionnaire.title ?? "",
    description: questionnaire.description ?? DEFAULT_DESCRIPTION,
    questions,
  };
};
