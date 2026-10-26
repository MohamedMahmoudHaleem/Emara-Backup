import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const circularsContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان التعميم",
    placeholder: "عنوان التعميم",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر التعميم",
    placeholder: "تاريخ نشر التعميم",
    required: true,
  },
  {
    type: "text",
    name: "description",
    label: "وصف التعميم",
    placeholder: "وصف التعميم",
    rows: 3,
  },
  {
    type: "file",
    name: "file",
    label: "ملف التعميم",
    hint: "الحد الأقصى لحجم الملف 2 ميجابايت",
    required: true,
  },
];
