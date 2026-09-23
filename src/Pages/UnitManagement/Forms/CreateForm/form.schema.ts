import * as yup from "yup";

import { type CreateFormFormValues, type InputTypeValue } from "../types/forms.type";

import {
  CAPABILITIES,
  capabilityEntries,
  getDefaultFileSettings,
  MAX_FILE_SIZE_DEFAULT,
} from "./capabilities";
import { getInputType } from "./input-types";

/**
 * Neutral shape every input carries; the capabilities a type declares are
 * folded on top to tighten exactly the fields they own. The lenient base is
 * deliberate: an input can switch type without tripping over leftovers (blank
 * options on a text question, say).
 */
const BASE_INPUT_SHAPE: Record<string, yup.AnySchema> = {
  type: yup.mixed<InputTypeValue>().required("نوع السؤال مطلوب"),
  label: yup
    .string()
    .trim()
    .max(255, "نص السؤال طويل للغاية")
    .required("نص السؤال مطلوب"),
  placeholder: yup
    .string()
    .trim()
    .max(255, "النص التوضيحي طويل للغاية")
    .default(""),
  is_required: yup.boolean().required(),
  options: yup
    .array()
    .of(yup.object({ value: yup.string().trim().default("") }))
    .default([]),
  limits: yup
    .object({
      min: yup.number().default(1),
      max: yup.number().default(255),
    })
    .default(() => ({ min: 1, max: 255 })),
  file_settings: yup
    .object({
      allowSpecificTypes: yup.boolean().default(false),
      allowedTypes: yup.array().of(yup.string().trim()).default([]),
      maxFiles: yup.number().default(1),
      maxFileSize: yup.number().default(MAX_FILE_SIZE_DEFAULT),
    })
    .default(() => getDefaultFileSettings()),
  date_settings: yup
    .object({
      min: yup.string().default(""),
      max: yup.string().default(""),
      calendarType: yup.string().default(""),
    })
    .default(() => ({ min: "", max: "", calendarType: "" })),
  time_settings: yup
    .object({
      time: yup.string().default(""),
    })
    .default(() => ({ time: "" })),
};

/**
 * Validation for one input row, built from the neutral shape plus whatever
 * capabilities the stored type declares. Row-specific because message limits
 * and requirements differ per type (a paragraph allows 1000 chars, a hint 255,
 * a file input requires 1–10 files, etc).
 */
const buildInputSchema = (type: InputTypeValue) => {
  const shape = { ...BASE_INPUT_SHAPE };

  for (const [key, config] of capabilityEntries(getInputType(type)?.capabilities)) {
    Object.assign(shape, CAPABILITIES[key].schemaFields(config));
  }

  return yup.object(shape);
};

export const formFormSchema = yup.object({
  title: yup
    .string()
    .trim()
    .max(255, "اسم الاستبيان طويل للغاية")
    .required("اسم الاستبيان مطلوب"),
  description: yup
    .string()
    .trim()
    .max(5000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
  inputs: yup
    .array()
    .of(yup.lazy((value) => buildInputSchema(value?.type ?? "text")))
    .min(1, "يجب إضافة سؤال واحد على الأقل")
    .required("الأسئلة مطلوبة"),
}) as yup.ObjectSchema<CreateFormFormValues>;