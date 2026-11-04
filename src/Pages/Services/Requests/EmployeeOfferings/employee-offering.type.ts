import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";

/**
 * The offering as `GET employee/offerings/{id}` returns it. The form's `inputs` are
 * the definition every ticket answer is validated against.
 */
/**
 * A ticket's saved answers, keyed by form input id (`answers["1"]`). Values come
 * back in the shape they were sent: strings, a string array for checkbox, and
 * an `IAttachment[]` for file inputs.
 */
export type TTicketAnswers = Record<string, unknown>;

export type TTicket = {
  id: number;
  status: { value: string; label: string };
  answers: TTicketAnswers | null;
  created_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
};

export type TEmployeeOffering = {
  id: number;
  title: string;
  form?: {
    id: number;
    title: string;
    description: string;
    is_published: boolean;
    inputs: FormInputResponse[];
  } | null;
};
