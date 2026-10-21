import * as yup from "yup";

import { type StaticPageFormValues } from "../types/staticPages.type";
import { hasContent } from "../staticPage.utils";

export const staticPageSchema = yup.object({
  title: yup
    .string()
    .trim()
    .max(255, "عنوان الصفحة طويل للغاية")
    .required("عنوان الصفحة مطلوب"),
  // The body is rich text, so it is validated on its plain text version:
  // an empty editor still reports `<p></p>`.
  content: yup
    .string()
    .max(500_000, "محتوى الصفحة طويل للغاية")
    .required("محتوى الصفحة مطلوب")
    .test(
      "has-content",
      "محتوى الصفحة مطلوب",
      (value) => hasContent(value),
    ),
  is_published: yup.boolean().default(true),
}) as yup.ObjectSchema<StaticPageFormValues>;
