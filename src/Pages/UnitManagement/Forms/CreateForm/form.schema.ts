import * as yup from "yup";

import {
  type CreateFormFormValues,
  type InputTypeValue,
} from "../types/forms.type";

import { MAX_FILE_SIZE_DEFAULT } from "./form.constants";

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
            is: (val: InputTypeValue) => val === "text" || val === "textarea",
            then: (placeholderSchema) =>
              placeholderSchema.max(1000, "الفقرة طويلة للغاية"),
            otherwise: (placeholderSchema) =>
              placeholderSchema.max(255, "النص التوضيحي طويل للغاية"),
          })
          .default(""),
        is_required: yup.boolean().required(),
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
            is: (val: InputTypeValue) =>
              ["multiple_choice", "checkboxes", "dropdown_list"].includes(val),
            then: (optionsSchema) =>
              optionsSchema.min(2, "يجب إضافة خيارين على الأقل"),
            otherwise: (optionsSchema) => optionsSchema.max(0),
          })
          .default([])
          .required(),
        file_settings: yup.lazy((_value, context) => {
          if (context.parent?.type === "file_upload") {
            return yup
              .object({
                allowSpecificTypes: yup.boolean().default(false),
                allowedTypes: yup
                  .array()
                  .of(yup.string().trim().required())
                  .when("allowSpecificTypes", {
                    is: true,
                    then: (arraySchema) =>
                      arraySchema.min(1, "حدد نوع ملف واحد على الأقل"),
                    otherwise: (arraySchema) => arraySchema.max(0),
                  }),
                maxFiles: yup
                  .number()
                  .min(1, "يجب اختيار ملف واحد على الأقل")
                  .max(10, "يمكن رفع 10 ملفات كحد أقصى")
                  .required("عدد الملفات مطلوب"),
                maxFileSize: yup
                  .number()
                  .required("الحد الأقصى لحجم الملف مطلوب"),
              })
              .default({
                allowSpecificTypes: false,
                allowedTypes: [],
                maxFiles: 1,
                maxFileSize: MAX_FILE_SIZE_DEFAULT,
              });
          }

          return yup
            .object({
              allowSpecificTypes: yup.boolean().default(false),
              allowedTypes: yup
                .array()
                .of(yup.string().trim().required())
                .max(0)
                .default([]),
              maxFiles: yup.number().nullable().default(null),
              maxFileSize: yup.number().nullable().default(null),
            })
            .default({
              allowSpecificTypes: false,
              allowedTypes: [],
              maxFiles: null,
              maxFileSize: null,
            });
        }),
      }),
    )
    .min(1, "يجب إضافة سؤال واحد على الأقل")
    .required("الأسئلة مطلوبة"),
}) as yup.ObjectSchema<CreateFormFormValues>;
