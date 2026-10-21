import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const decisionsContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان القرار",
    placeholder: "عنوان القرار",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر القرار",
    placeholder: "تاريخ نشر القرار",
    required: true,
  },
  {
    type: "text",
    name: "description",
    label: "وصف القرار",
    placeholder: "وصف القرار",
    rows: 3,
  },
  {
    type: "file",
    name: "file",
    label: "ملف القرار",
    hint: "الحد الأقصى لحجم الملف 2 ميجابايت",
    required: true,
  },
];
