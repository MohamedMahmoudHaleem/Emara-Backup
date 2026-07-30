import * as yup from "yup";

import {
  type CreateQuestionnaireFormValues,
  type QuestionTypeValue,
} from "../types/questionnaires.type";

import { MAX_FILE_SIZE_DEFAULT } from "./questionnaire-form.constants";

export const questionnaireFormSchema = yup.object({
  questionnaire_name: yup
    .string()
    .trim()
    .max(255, "اسم الاستبيان طويل للغاية")
    .required("اسم الاستبيان مطلوب"),
  description: yup
    .string()
    .trim()
    .max(1000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
  questions: yup
    .array()
    .of(
      yup.object({
        type: yup.mixed<QuestionTypeValue>().required("نوع السؤال مطلوب"),
        question_name: yup
          .string()
          .trim()
          .max(255, "نص السؤال طويل للغاية")
          .required("نص السؤال مطلوب"),
        placeholder: yup
          .string()
          .trim()
          .when("type", {
            is: (val: QuestionTypeValue) => val === "paragraph",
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
            })
          )
          .when("type", {
            is: (val: QuestionTypeValue) =>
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
        scale_settings: yup.lazy((_value, context) => {
          if (context.parent?.type === "linear_scale") {
            return yup
              .object({
                from: yup
                  .number()
                  .min(0, "القيمة الدنيا يجب أن تكون 0 أو أكبر")
                  .max(9, "القيمة الدنيا يجب أن تكون أقل من القيمة العليا")
                  .required("القيمة الدنيا مطلوبة"),
                to: yup
                  .number()
                  .min(1, "القيمة العليا يجب أن تكون أكبر من القيمة الدنيا")
                  .max(10, "القيمة العليا يجب أن تكون 10 أو أقل")
                  .required("القيمة العليا مطلوبة"),
              })
              .test(
                "scale-range",
                "القيمة العليا يجب أن تكون أكبر من القيمة الدنيا",
                (value) => {
                  if (!value) {
                    return false;
                  }

                  return value.to > value.from;
                }
              )
              .default({
                from: 1,
                to: 5,
              });
          }

          return yup
            .object({
              from: yup.number().nullable().default(null),
              to: yup.number().nullable().default(null),
            })
            .default({
              from: null,
              to: null,
            });
        }),
      })
    )
    .min(1, "يجب إضافة سؤال واحد على الأقل")
    .required("الأسئلة مطلوبة"),
}) as yup.ObjectSchema<CreateQuestionnaireFormValues>;
