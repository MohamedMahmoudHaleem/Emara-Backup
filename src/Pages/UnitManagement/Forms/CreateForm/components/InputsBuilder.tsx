import { Stack } from "@mui/material";
import type { Control, FieldArrayWithId } from "react-hook-form";

import type { CreateFormFormValues } from "../../types/forms.type";
import { InputItem } from "./InputItem";

type InputsBuilderProps = {
  control: Control<CreateFormFormValues>;
  inputs: FieldArrayWithId<CreateFormFormValues, "inputs", "id">[];
  selectedInputIndex: number;
  onSelectInput: (index: number) => void;
  onDuplicateInput: (index: number) => void;
  onRemoveInput: (index: number) => void;
  readOnly?: boolean;
};

export function InputsBuilder({
  control,
  inputs,
  selectedInputIndex,
  onSelectInput,
  onDuplicateInput,
  onRemoveInput,
  readOnly = false,
}: InputsBuilderProps) {
  return (
    <Stack gap="20px">
      {inputs.map((input, index) => (
        <InputItem
          key={input.id}
          control={control}
          index={index}
          selected={!readOnly && index === selectedInputIndex}
          onSelect={() => onSelectInput(index)}
          onDuplicate={() => onDuplicateInput(index)}
          onRemove={() => onRemoveInput(index)}
          disableRemove={inputs.length === 1}
          readOnly={readOnly}
        />
      ))}
    </Stack>
  );
}
