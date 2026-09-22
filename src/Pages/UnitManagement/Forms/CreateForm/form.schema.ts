import * as yup from "yup";

import { type CreateFormFormValues, type InputTypeValue } from "../types/forms.type";

import { getDefaultFileSettings, getInputType, hasOptions } from "./input-types";

/**
 * Inputs that carry a paragraph body accept a longer placeholder; the rest are
 * short hints.
 */
const usesLongPlaceholder = (type: InputTypeValue) =>
  Boolean(getInputType(type)?.placeholder?.fromDescription);

export const formFormSchema = yup.object({
  title: yup
    .string()
    .trim()
    .max(255, "اسم الاستبيان طويل للغاية")
    .required("اسم الاستبيان مطلوب"),
  description: yup
    .string()
    .trim()
    .max(1000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
  inputs: yup
    .array()
    .of(
      yup.object({
        type: yup.mixed<InputTypeValue>().required("نوع السؤال مطلوب"),
        label: yup
          .string()
          .trim()
          .max(255, "نص السؤال طويل للغاية")
          .required("نص السؤال مطلوب"),
        placeholder: yup
          .string()
          .trim()
          .when("type", {
            is: usesLongPlaceholder,
            then: (placeholderSchema) =>
              placeholderSchema.max(1000, "الفقرة طويلة للغاية"),
            otherwise: (placeholderSchema) =>
              placeholderSchema.max(255, "النص التوضيحي طويل للغاية"),
          })
          .default(""),
        is_required: yup.boolean().required(),
        // Types without an option list simply ignore whatever is left in the
        // array, so an input can switch type without losing (or tripping over)
        // its options.
        options: yup
          .array()
          .of(
            yup.object({
              value: yup
                .string()
                .trim()
                .max(255, "نص الخيار طويل للغاية")
                .required("نص الخيار مطلوب"),
            }),
          )
          .when("type", {
            is: (type: InputTypeValue) => hasOptions(type),
            then: (optionsSchema) =>
              optionsSchema.min(2, "يجب إضافة خيارين على الأقل"),
            otherwise: (optionsSchema) => optionsSchema,
          })
          .default([])
          .required(),
        file_settings: yup
          .object({
            allowSpecificTypes: yup.boolean().default(false),
            allowedTypes: yup.array().of(yup.string().trim().required()).default([]),
            maxFiles: yup
              .number()
              .min(1, "يجب اختيار ملف واحد على الأقل")
              .max(10, "يمكن رفع 10 ملفات كحد أقصى")
              .required("عدد الملفات مطلوب"),
            maxFileSize: yup
              .number()
              .required("الحد الأقصى لحجم الملف مطلوب"),
          })
          .default(() => getDefaultFileSettings()),
      }),
    )
    .min(1, "يجب إضافة سؤال واحد على الأقل")
    .required("الأسئلة مطلوبة"),
}) as yup.ObjectSchema<CreateFormFormValues>;
