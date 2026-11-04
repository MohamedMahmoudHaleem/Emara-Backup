import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import {
  FormInputMetadata,
  FormInputResponse,
  InputTypeValue,
} from "@/Pages/UnitManagement/Forms/types/forms.type";
import { TObject } from "@/utils/connection/network";
import { format, parse } from "date-fns";
import * as yup from "yup";
import { TTicket } from "./employee-offering.type";

const TEXTAREA_ROWS = 4;

/** The API validates dates as `Y-m-d`. */
const DATE_FORMAT = "yyyy-MM-dd";
/** `metadata.time` is a PHP date format. */
const FULL_DAY_TIME_FORMAT = "H:i";
/** date-fns equivalent of PHP's 12-hour `h:i A`. */
const MERIDIEM_TIME_FORMAT = "hh:mm a";

const REQUIRED_MESSAGE = "هذا الحقل مطلوب";
const INVALID_OPTION_MESSAGE = "القيمة المختارة غير صحيحة";
const INVALID_FILE_MESSAGE = "يجب إرفاق ملف";
const INVALID_FILE_SIZE_MESSAGE = "حجم الملف أكبر من الحد المسموح";
const INVALID_FILE_TYPE_MESSAGE = "صيغة الملف غير مدعومة";

const getType = (input: FormInputResponse) =>
  (input?.type?.value ?? "text") as InputTypeValue;

/** The field name is the input id, which doubles as the `answers[<id>]` key. */
const getName = (input: FormInputResponse) => String(input.id);

const getOptions = (input: FormInputResponse) => input.metadata?.options ?? [];

const toNumber = (value?: number | string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

const toTimeFormat = (metadata?: FormInputMetadata | null) =>
  metadata?.time === FULL_DAY_TIME_FORMAT ? "HH:mm" : MERIDIEM_TIME_FORMAT;


const toSelectOptions = (input: FormInputResponse) =>
  getOptions(input).map((option) => ({ label: option, value: option }));

const getFileExtension = (file: File) =>
  file?.name?.split(".").pop()?.toLowerCase() ?? "";

/** Passes when the input restricts nothing (`metadata.allow_types` is off). */
const buildFileTypeTest =
  (allowedTypes: string[]) =>
  (value: any): boolean => {
    const allowed = allowedTypes.map((type) =>
      type.replace(/^\./, "").toLowerCase(),
    );

    if (!allowed.length) return true;

    return !value?.name || allowed.includes(getFileExtension(value));
  };

/** `File` answers: count, size (KB) and extension, all from `metadata`. */
const buildFileSchema = (metadata?: FormInputMetadata | null) => {
  const maxFiles = toNumber(metadata?.max_files) ?? 1;
  const maxFileSize = toNumber(metadata?.max_file_size);
  const allowedTypes = metadata?.allow_types ? (metadata?.types ?? []) : [];

  return yup
    .array()
    .of(
      yup
        .mixed()
        .required(INVALID_FILE_MESSAGE)
        .test(
          "is_file",
          INVALID_FILE_MESSAGE,
          (value: any) => value instanceof File,
        )
        .test(
          "file_size",
          INVALID_FILE_SIZE_MESSAGE,
          (value: any) =>
            !value?.size ||
            maxFileSize === undefined ||
            value.size <= maxFileSize,
        )
        .test(
          "file_type",
          INVALID_FILE_TYPE_MESSAGE,
          buildFileTypeTest(allowedTypes),
        ),
    )
    .max(maxFiles, `يمكن رفع ${maxFiles} ملفات كحد أقصى`);
};

/**
 * One schema field per form input, mirroring the API's per-type rules so the
 * user gets the same answer without a round trip.
 */
const buildFieldSchema = (input: FormInputResponse): yup.AnySchema => {
  const metadata = input.metadata;
  const isRequired = Boolean(input.is_required);

  switch (getType(input)) {
    case "text":
    case "textarea": {
      const min = toNumber(metadata?.min);
      const max = toNumber(metadata?.max);

      let schema = yup.string().trim();

      if (min !== undefined)
        schema = schema.min(min, `الحد الأدنى ${min} أحرف`);
      if (max !== undefined)
        schema = schema.max(max, `الحد الأقصى ${max} أحرف`);

      return isRequired ? schema.required(REQUIRED_MESSAGE) : schema.nullable();
    }

    case "select":
    case "radio": {
      const options = getOptions(input);

      let schema = yup.string().trim();

      if (options.length)
        schema = schema.oneOf(options, INVALID_OPTION_MESSAGE);

      return isRequired ? schema.required(REQUIRED_MESSAGE) : schema.nullable();
    }

    case "checkbox": {
      const options = getOptions(input);

      let optionSchema = yup.string();

      if (options.length)
        optionSchema = optionSchema.oneOf(options, INVALID_OPTION_MESSAGE);

      let schema = yup.array().of(optionSchema.required(REQUIRED_MESSAGE));

      if (isRequired)
        schema = schema.min(1, REQUIRED_MESSAGE).required(REQUIRED_MESSAGE);

      return schema.nullable();
    }

    case "date": {
      let schema = yup.date();

      const min = metadata?.min ? new Date(metadata.min) : undefined;
      const max = metadata?.max ? new Date(metadata.max) : undefined;

      if (min && !Number.isNaN(min.getTime()))
        schema = schema.min(min, `التاريخ لا يقل عن ${metadata?.min}`);
      if (max && !Number.isNaN(max.getTime()))
        schema = schema.max(max, `التاريخ لا يتجاوز ${metadata?.max}`);

      return isRequired ? schema.required(REQUIRED_MESSAGE) : schema.nullable();
    }

    case "time": {
      const schema = yup.date();

      return isRequired ? schema.required(REQUIRED_MESSAGE) : schema.nullable();
    }

    case "file": {
      let schema = buildFileSchema(metadata);

      if (isRequired)
        schema = schema.min(1, REQUIRED_MESSAGE).required(REQUIRED_MESSAGE);

      return schema.nullable();
    }
  }
};

/** Maps the offering form's inputs to what `DynamicForm` renders. */
export const mapInputsToFormInputs = (
  inputs: FormInputResponse[],
): IFormInput[] =>
  inputs.map((input) => {
    const baseInput = {
      label: input.label,
      name: getName(input),
      required: input.is_required,
      placeholder: input.placeholder ?? undefined,
    };

    switch (getType(input)) {
      case "text":
        return { ...baseInput, type: "text" };

      case "textarea":
        return { ...baseInput, type: "text", rows: TEXTAREA_ROWS };

      case "select":
        return {
          ...baseInput,
          type: "select",
          options: toSelectOptions(input),
        };

      case "radio":
        return {
          ...baseInput,
          type: "radio",
          options: toSelectOptions(input),
        };

      case "checkbox":
        return {
          ...baseInput,
          type: "checkbox",
          options: toSelectOptions(input),
        };

      case "file":
        return {
          ...baseInput,
          type: "file",
          multiple: true,
          hint: `الحد الأقصى لحجم الملف المسموح به هو ${Math.round(
            (input?.metadata?.max_file_size ?? 0) / (1024 * 1024),
          )} ميجابايت و تشمل الصيغ المدعومة ${
            input?.metadata?.allow_types
              ? input?.metadata?.types?.join(", ")
              : ""
          }`,
        };

      case "date":
        return {
          ...baseInput,
          type: "date",
          calendarType: input?.metadata?.calendar_type,
          disablePast: false,
        };

      case "time":
        return { ...baseInput, type: "time" };
    }
  });

/** Every field needs a starting value so arrays and pickers can be controlled. */
export const getDefaultValues = (inputs: FormInputResponse[]): TObject => {
  const values: TObject = {};

  inputs.forEach((input) => {
    const name = getName(input);

    switch (getType(input)) {
      case "checkbox":
        values[name] = [];
        return;
      case "file":
        values[name] = [];
        return;
      case "text":
      case "textarea":
        values[name] = "";
        return;
      default:
        values[name] = null;
    }
  });

  return values;
};

export const buildTicketSchema = (inputs: FormInputResponse[]) => {
  const shape: Record<string, yup.AnySchema> = {};

  inputs.forEach((input) => {
    shape[getName(input)] = buildFieldSchema(input);
  });

  return yup.object(shape);
};

const appendEmptyAnswer = (formData: FormData, key: string) => {
  formData.append(key, "");
};

const appendAnswer = (
  formData: FormData,
  input: FormInputResponse,
  value: unknown,
) => {
  const key = `answers[${input.id}]`;

  // The API wants a key for every input, with a null-ish value when the answer
  // is optional and left empty.
  if (value === null || value === undefined || value === "") {
    appendEmptyAnswer(formData, key);
    return;
  }

  if (Array.isArray(value) && !value.length) {
    appendEmptyAnswer(formData, key);
    return;
  }

  switch (getType(input)) {
    case "date":
      formData.append(key, format(new Date(value as Date), DATE_FORMAT));
      return;

    case "time":
      formData.append(
        key,
        format(new Date(value as Date), toTimeFormat(input.metadata)),
      );
      return;

    case "checkbox":
      (value as string[]).forEach((option, index) =>
        formData.append(`${key}[${index}]`, option),
      );
      return;

    case "file":
      (value as File[]).forEach((file, index) =>
        formData.append(`${key}[${index}]`, file),
      );
      return;

    default:
      formData.append(key, String(value));
  }
};

/** `multipart/form-data` body: one `answers[<inputId>]` entry per input. */
export const buildAnswersFormData = (
  answers: TObject,
  inputs: FormInputResponse[],
) => {
  const formData = new FormData();

  inputs.forEach((input) =>
    appendAnswer(formData, input, answers?.[getName(input)]),
  );

  return formData;
};

/**
 * Stored answers become the form's starting values. Dates and times come back
 * as the strings we sent, which the pickers need as `Date`, and a ticket may
 * predate the current form, so an answer with no matching input is ignored.
 */
export const getTicketValues = (
  ticketData: Pick<TTicket, "answers"> | undefined,
  inputs: FormInputResponse[],
): TObject => {
  const values = getDefaultValues(inputs);

  inputs.forEach((input) => {
    const answer = ticketData?.answers?.[getName(input)];

    if (answer === null || answer === undefined || answer === "") return;

    switch (getType(input)) {
      case "date":
      case "time": {
        // Parsed with the format the answer was written in, so the value stays
        // local: `new Date("2026-01-05")` would be UTC midnight and show the
        // previous day west of Greenwich.
        const answerDate = parse(
          answer as string,
          getType(input) === "date"
            ? DATE_FORMAT
            : toTimeFormat(input.metadata),
          new Date(),
        );
        values[getName(input)] = Number.isNaN(answerDate.getTime())
          ? null
          : answerDate;
        return;
      }
      default:
        values[getName(input)] = answer;
    }
  });

  return values;
};

/** Server errors are keyed `answers.1` / `answers[1]`; fields are named by id. */
const ANSWERS_ERROR_KEY = /^answers[.[](\d+)/;

export const toFieldName = (errorKey: string) =>
  errorKey.match(ANSWERS_ERROR_KEY)?.[1] ?? errorKey;
