import {
  Button,
  FormHelperText,
  IconButton,
  Input,
  Radio,
  Stack,
} from "@mui/material";
import { Controller, type FieldArrayWithId } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import { type QuestionOptionsListProps } from "./question-item.types";
import CustomCheckbox from "@/Components/CustomCheckbox";

const MIN_OPTIONS = 2;

export function QuestionOptionsList({
  control,
  index,
  questionType,
  options,
  onAddOption,
  onRemoveOption,
  readOnly = false,
}: QuestionOptionsListProps) {
  const canRemoveOption = options.length > MIN_OPTIONS;

  const handleRemoveOption = (optionIndex: number) => {
    if (!canRemoveOption || readOnly) {
      return;
    }

    onRemoveOption(optionIndex);
  };

  return (
    <Stack spacing={1}>
      {options.map(
        (
          option: FieldArrayWithId<any, "questions", "id">,
          optionIndex: number,
        ) => (
          <Stack
            key={option.id}
            direction="row"
            alignItems="center"
            spacing={1}
          >
            {questionType === "multiple_choice" ? <Radio disabled /> : null}
            {questionType === "checkboxes" ? (
              <CustomCheckbox isDisabled />
            ) : null}

            <Controller
              control={control}
              name={`questions.${index}.options.${optionIndex}.value`}
              defaultValue=""
              render={({ field, fieldState }) => (
                <Stack width="100%">
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    fullWidth
                    placeholder={`الخيار ${optionIndex + 1}`}
                    error={Boolean(fieldState.error)}
                    disableUnderline
                    disabled={readOnly}
                    sx={{
                      borderBottom: "none",
                      fontWeight: "600",
                      color: "rgba(22, 22, 22, 1)",
                      "& .MuiInputBase-input": {
                        pb: 0,
                      },
                      "& input::placeholder": {
                        color: "rgba(22, 22, 22, 1)",
                        opacity: 1,
                      },
                    }}
                  />
                  {fieldState.error ? (
                    <FormHelperText
                      sx={{ color: "error.main", textAlign: "right" }}
                    >
                      {fieldState.error.message}
                    </FormHelperText>
                  ) : null}
                </Stack>
              )}
            />

            {readOnly ? null : (
              <IconButton
                type="button"
                onClick={() => handleRemoveOption(optionIndex)}
                disabled={!canRemoveOption}
              >
                <SvgColor width={20} src="/assets/images/icons/delete.svg" />
              </IconButton>
            )}
          </Stack>
        ),
      )}

      {readOnly ? null : (
        <Button
          startIcon={
            <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
          }
          sx={{ mt: 2 }}
          type="button"
          onClick={() => onAddOption()}
        >
          إضافة خيار
        </Button>
      )}
    </Stack>
  );
}
