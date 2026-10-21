import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const policiesContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان السياسة",
    placeholder: "عنوان السياسة",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر السياسة",
    placeholder: "تاريخ نشر السياسة",
    required: true,
  },
  {
    type: "text",
    name: "description",
    label: "وصف السياسة",
    placeholder: "وصف السياسة",
    rows: 3,
  },
  {
    type: "file",
    name: "file",
    label: "ملف السياسة",
    hint: "الحد الأقصى لحجم الملف 2 ميجابايت",
    required: true,
  },
];
