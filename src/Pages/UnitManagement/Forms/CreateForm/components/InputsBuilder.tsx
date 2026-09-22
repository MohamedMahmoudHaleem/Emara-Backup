import { Stack } from "@mui/material";
import { Control, FieldArrayWithId } from "react-hook-form";

import { QuestionItem } from "./InputItem";

type InputsBuilderProps = {
  control: Control<any>;
  inputs: FieldArrayWithId<any, "inputs", "id">[];
  selectedQuestionIndex: number;
  onSelectQuestion: (index: number) => void;
  onDuplicateQuestion: (index: number) => void;
  onRemoveQuestion: (index: number) => void;
  readOnly?: boolean;
};

export function InputsBuilder({
  control,
  inputs,
  selectedQuestionIndex,
  onSelectQuestion,
  onDuplicateQuestion,
  onRemoveQuestion,
  readOnly = false,
}: InputsBuilderProps) {
  return (
    <Stack gap="20px">
      {inputs.map((question, index) => (
        <QuestionItem
          key={question.id}
          control={control}
          index={index}
          selected={!readOnly && index === selectedQuestionIndex}
          onSelect={() => onSelectQuestion(index)}
          onDuplicate={() => onDuplicateQuestion(index)}
          onRemove={() => onRemoveQuestion(index)}
          disableRemove={inputs.length === 1}
          readOnly={readOnly}
        />
      ))}
    </Stack>
  );
}
