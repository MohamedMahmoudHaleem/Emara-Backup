import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";

/**
 * The ticket as `GET employee/tickets/{id}` returns it. The form's `inputs` are
 * the definition every case answer is validated against.
 */
/**
 * A case's saved answers, keyed by form input id (`answers["1"]`). Values come
 * back in the shape they were sent: strings, a string array for checkbox, and
 * an `IAttachment[]` for file inputs.
 */
export type TCaseAnswers = Record<string, unknown>;

export type TCase = {
  id: number;
  status: { value: string; label: string };
  answers: TCaseAnswers | null;
  created_at?: {
    timestamp: number;
    string: string;
    human: string;
    date: string;
    time: string;
  };
};

export type TEmployeeTicket = {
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
