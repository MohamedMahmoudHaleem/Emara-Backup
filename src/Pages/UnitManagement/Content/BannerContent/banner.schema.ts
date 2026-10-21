import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import * as yup from "yup";

export const bannerSchema = yup.object({
  title: yup
    .string()
    .max(255, "العنوان طويل جداً")
    .trim()
    .required("العنوان مطلوب"),
  description: yup
    .string()
    .max(5000, "المحتوى طويل جداً")
    .trim()
    .required("المحتوى مطلوب"),
  published_at: yup
    .date()
    .typeError("تاريخ النشر مطلوب")
    .required("تاريخ النشر مطلوب"),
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
});
