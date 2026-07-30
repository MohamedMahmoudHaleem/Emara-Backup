import { Stack } from "@mui/material";
import { Control, FieldArrayWithId } from "react-hook-form";

import { QuestionItem } from "./QuestionItem";

type QuestionsBuilderProps = {
  control: Control<any>;
  questions: FieldArrayWithId<any, "questions", "id">[];
  selectedQuestionIndex: number;
  onSelectQuestion: (index: number) => void;
  onDuplicateQuestion: (index: number) => void;
  onRemoveQuestion: (index: number) => void;
  readOnly?: boolean;
};

export function QuestionsBuilder({
  control,
  questions,
  selectedQuestionIndex,
  onSelectQuestion,
  onDuplicateQuestion,
  onRemoveQuestion,
  readOnly = false,
}: QuestionsBuilderProps) {
  return (
    <Stack gap="20px">
      {questions.map((question, index) => (
        <QuestionItem
          key={question.id}
          control={control}
          index={index}
          selected={!readOnly && index === selectedQuestionIndex}
          onSelect={() => onSelectQuestion(index)}
          onDuplicate={() => onDuplicateQuestion(index)}
          onRemove={() => onRemoveQuestion(index)}
          disableRemove={questions.length === 1}
          readOnly={readOnly}
        />
      ))}
    </Stack>
  );
}
