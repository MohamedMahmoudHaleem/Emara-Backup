import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const rulesContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان القاعدة",
    placeholder: "عنوان القاعدة",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر القاعدة",
    placeholder: "تاريخ نشر القاعدة",
    required: true,
  },
  {
    type: "text",
    name: "description",
    label: "وصف القاعدة",
    placeholder: "وصف القاعدة",
    rows: 3,
  },
  {
    type: "file",
    name: "file",
    label: "ملف القاعدة",
    hint: "الحد الأقصى لحجم الملف 2 ميجابايت",
    required: true,
  },
];
