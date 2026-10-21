import { getTodayDate } from "@/utils/helpers/getTodayDate";
import * as yup from "yup";

const question = () =>
  yup
    .string()
    .max(255, "السؤال طويل جداً")
    .trim()
    .required("السؤال مطلوب");

const answer = () =>
  yup
    .string()
    .max(5000, "الإجابة طويلة جداً")
    .trim()
    .required("الإجابة مطلوبة");

export const faqSchema = yup.object({
  question: question(),
  answer: answer(),
  published_at: yup
    .date()
    .typeError("تاريخ النشر مطلوب")
    .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
    .required("تاريخ النشر مطلوب"),
});

/**
 * The publish date of an existing FAQ can be in the past (already published),
 * so the update form only prevents moving it earlier than its current value.
 */
export const faqUpdateSchema = (currentPublishedAt?: Date) =>
  yup.object({
    question: question(),
    answer: answer(),
    published_at: yup
      .date()
      .typeError("تاريخ النشر مطلوب")
      .min(
        currentPublishedAt ?? getTodayDate(),
        "لا يمكن تعديل تاريخ النشر إلى تاريخ سابق",
      )
      .required("تاريخ النشر مطلوب"),
  });
