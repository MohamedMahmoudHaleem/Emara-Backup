import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const guidelinesContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان الدليل الإرشادي",
    placeholder: "عنوان الدليل الإرشادي",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر الدليل الإرشادي",
    placeholder: "تاريخ نشر الدليل الإرشادي",
    required: true,
  },
  {
    type: "text",
    name: "description",
    label: "وصف الدليل الإرشادي",
    placeholder: "وصف الدليل الإرشادي",
    rows: 3,
  },
  {
    type: "file",
    name: "file",
    label: "ملف الدليل الإرشادي",
    hint: "الحد الأقصى لحجم الملف 2 ميجابايت",
    required: true,
  },
];
