import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import * as yup from "yup";

export const bannerSchema = yup.object({
  title: yup
    .string()
    .max(255, "العنوان طويل جداً")
    .trim()
    .required("العنوان مطلوب"),
  url: yup
    .string()
    .trim()
    .max(500, "الرابط طويل جداً")
    .optional()
    .test("is_url", "الرابط غير صالح", (value) => {
      if (!value) return true;
      return /^https?:\/\/\S+$/.test(value);
    }),
  starts_at: yup
    .date()
    .typeError("تاريخ بداية العرض مطلوب")
    .required("تاريخ بداية العرض مطلوب"),
  ends_at: yup
    .date()
    .typeError("تاريخ نهاية العرض غير صالح")
    .optional()
    .min(
      yup.ref("starts_at"),
      "تاريخ نهاية العرض يجب أن يكون بعد تاريخ البداية",
    ),
  image: yup
    .mixed()
    .test(
      "file_size_must_be_less_than_2MB",
      "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
      (value: any) => {
        if (!value || value?.id) return true;
        return value && value.size <= 2 * 1024 * 1024;
      },
    )
    .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
      if (!value || value?.id) return true;
      return value && SUPPORTED_FORMATS.includes(value.type);
    })
    .required("الصورة مطلوبة"),
  is_active: yup.boolean().optional(),
});
