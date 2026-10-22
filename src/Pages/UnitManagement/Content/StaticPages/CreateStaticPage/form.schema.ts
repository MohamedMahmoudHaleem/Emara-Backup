import { getTodayDate } from "@/utils/helpers/getTodayDate";
import * as yup from "yup";

import { type StaticPageFormValues } from "../types/staticPages.type";
import { hasContent } from "../staticPage.utils";

/**
 * The publish date of an existing page can be in the past (already published),
 * so the edit form only prevents moving it earlier than its current value.
 */
export const getStaticPageSchema = (currentPublishedAt?: Date) =>
  yup.object({
    title: yup
      .string()
      .trim()
      .max(255, "عنوان الصفحة طويل للغاية")
      .required("عنوان الصفحة مطلوب"),
    // The body is rich text, so the API limit applies to the stored HTML
    // (markup included), while emptiness is checked on the plain text
    // version because an empty editor still reports `<p></p>`.
    content: yup
      .string()
      .max(5_000, "محتوى الصفحة طويل للغاية")
      .required("محتوى الصفحة مطلوب")
      .test(
        "has-content",
        "محتوى الصفحة مطلوب",
        (value) => hasContent(value),
      ),
    published_at: yup
      .date()
      .typeError("تاريخ النشر مطلوب")
      .min(
        currentPublishedAt ?? getTodayDate(),
        currentPublishedAt
          ? "لا يمكن تعديل تاريخ النشر إلى تاريخ سابق"
          : "يجب أن يكون تاريخ النشر اليوم أو في المستقبل",
      )
      .required("تاريخ النشر مطلوب"),
  }) as yup.ObjectSchema<StaticPageFormValues>;
