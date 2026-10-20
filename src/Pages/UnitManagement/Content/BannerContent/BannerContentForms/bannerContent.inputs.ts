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
    type: "text",
    name: "url",
    label: "رابط البانر",
    placeholder: "https://example.com",
  },
  {
    type: "date",
    name: "starts_at",
    label: "تاريخ بداية العرض",
    placeholder: "تاريخ بداية العرض",
    required: true,
  },
  {
    type: "date",
    name: "ends_at",
    label: "تاريخ نهاية العرض",
    placeholder: "تاريخ نهاية العرض",
  },
  {
    type: "file",
    name: "image",
    label: "صورة البانر",
    hint: "يُفضّل أن يكون مقاس الصورة 1200×400 وبحد أقصى 2 ميجابايت",
    required: true,
  },
  {
    type: "switch",
    name: "is_active",
    label: "تفعيل البانر",
  },
];
