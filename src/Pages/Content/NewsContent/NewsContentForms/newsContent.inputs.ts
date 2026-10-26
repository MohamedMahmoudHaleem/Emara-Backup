import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const newsContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "title",
    label: "عنوان الخبر",
    placeholder: "عنوان الخبر",
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ نشر الخبر",
    placeholder: "تاريخ نشر الخبر",
    required: true,
  },
  {
    type: "date",
    name: "unpublished_at",
    label: "تاريخ إلغاء نشر الخبر",
    placeholder: "تاريخ إلغاء نشر الخبر",
  },
  {
    type: "text",
    name: "content",
    label: "محتوى الخبر",
    placeholder: "محتوى الخبر",
    rows: 3,
    required: true,
  },
  {
    type: "file",
    name: "featured_image",
    label: "إرفاق صورة",
    required: true,
  },
];
