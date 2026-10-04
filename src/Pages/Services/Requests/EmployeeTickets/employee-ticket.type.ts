import { FormInputResponse } from "@/Pages/UnitManagement/Forms/types/forms.type";

/**
 * The ticket as `GET employee/tickets/{id}` returns it. The form's `inputs` are
 * the definition every case answer is validated against.
 */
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
