import { IFormInput } from "@/Components/DynamicForm/formInput.type";

export const faqContentInputs: IFormInput[] = [
  {
    type: "text",
    name: "question",
    label: "السؤال",
    placeholder: "السؤال",
    required: true,
  },
  {
    type: "text",
    name: "answer",
    label: "الإجابة",
    placeholder: "الإجابة",
    rows: 5,
    required: true,
  },
  {
    type: "date",
    name: "published_at",
    label: "تاريخ النشر",
    placeholder: "تاريخ النشر",
    required: true,
  },
];
