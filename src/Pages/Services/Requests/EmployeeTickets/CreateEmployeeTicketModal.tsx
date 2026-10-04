import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import {
  FormInputMetadata,
  FormInputPayload,
} from "@/Pages/UnitManagement/Forms/types/forms.type";

type Props = { inputs: FormInputPayload[] };

const TEXTAREA_ROWS = 4;

const toOptions = (metadata?: FormInputMetadata) =>
  (metadata?.options ?? []).map((option) => ({
    label: option,
    value: option,
  }));

/** Maps a form input coming from the API to what `DynamicForm` renders. */
const toFormInput = (input: FormInputPayload): IFormInput => {
  const baseInput = {
    label: input.label,
    name: String(input.id),
    required: input.is_required,
    placeholder: input.placeholder,
  };

  switch (input.type) {
    case "text":
      return { ...baseInput, type: "text" };

    case "textarea":
      return { ...baseInput, type: "text", rows: TEXTAREA_ROWS };

    case "select":
      return {
        ...baseInput,
        type: "select",
        options: toOptions(input.metadata),
      };

    case "radio":
      return {
        ...baseInput,
        type: "radio",
        options: toOptions(input.metadata),
      };

    case "checkbox":
      return {
        ...baseInput,
        type: "checkbox",
        options: toOptions(input.metadata),
      };

    case "file":
      return {
        ...baseInput,
        type: "file",
        multiple: (input.metadata?.max_files ?? 1) > 1,
      };

    case "date":
      return { ...baseInput, type: "date" };

    case "time":
      return { ...baseInput, type: "time" };
  }
};

export default function CreateEmployeeTicketModal({ inputs = [] }: Props) {
  return (
    <div>
      <DynamicForm inputs={inputs.map(toFormInput)} />
    </div>
  );
}