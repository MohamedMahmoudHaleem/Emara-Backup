import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const bannerContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان البانر",
    placeholder: "عنوان البانر",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر البانر",
    placeholder: "تاريخ نشر البانر",
    required: true,
  },
  {
    type: "text",
    name: "description",
    label: "محتوى البانر",
    placeholder: "محتوى البانر",
    rows: 3,
    required: true,
  },
  {
    type: "file",
    name: "image",
    label: "صورة البانر",
    hint: "يُفضّل أن يكون مقاس الصورة 1200×400 وبحد أقصى 2 ميجابايت",
    required: true,
  },
];
