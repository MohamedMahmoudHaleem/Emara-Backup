import { Box, IconButton, Stack, Tooltip } from "@mui/material";
import { Control, FieldArrayWithId, UseFormSetValue } from "react-hook-form";

import { QuestionItem } from "./QuestionItem";
import { SvgColor } from "@/Components/SvgColor";

type QuestionTypeOption = {
  value: string;
  label: string;
};

type QuestionsBuilderProps = {
  control: Control<any>;
  questions: FieldArrayWithId<any, "questions", "id">[];
  questionTypes: QuestionTypeOption[];
  onAddQuestion: () => void;
  onDuplicateQuestion: (index: number) => void;
  onRemoveQuestion: (index: number) => void;
  setValue: UseFormSetValue<any>;
  readOnly?: boolean;
};

export function QuestionsBuilder({
  control,
  questions,
  questionTypes,
  onAddQuestion,
  onDuplicateQuestion,
  onRemoveQuestion,
  setValue,
  readOnly = false,
}: QuestionsBuilderProps) {
  return (
    <Box mt={4}>
      <Stack spacing={3}>
        {questions.map((question, index) => (
          <QuestionItem
            key={question.id}
            control={control}
            index={index}
            questionTypes={questionTypes}
            onDuplicate={() => onDuplicateQuestion(index)}
            onRemove={() => onRemoveQuestion(index)}
            disableRemove={questions.length === 1}
            setValue={setValue}
            readOnly={readOnly}
          />
        ))}
      </Stack>

      {readOnly ? null : (
        <Tooltip arrow title="إضافة سؤال">
          <IconButton
            type="button"
            onClick={onAddQuestion}
            sx={{
              mt: 3,
              backgroundColor: "primary.main",
              color: "#fff",
              borderRadius: "4px",
              width: 40,
              height: 40,
              "&:hover": {
                backgroundColor: "primary.dark",
              },
              display: "block",
              mx: "auto",
            }}
          >
            <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
}
