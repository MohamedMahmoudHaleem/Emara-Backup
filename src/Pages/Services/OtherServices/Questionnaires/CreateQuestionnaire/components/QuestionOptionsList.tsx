import { Button, IconButton, Stack, TextField } from "@mui/material";
import { Controller, type FieldArrayWithId } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import { type QuestionOptionsListProps } from "./question-item.types";
import { SettingsFieldLabel } from "./settings-panel-fields";

const MIN_OPTIONS = 2;

export function QuestionOptionsList({
  control,
  index,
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
    <Stack gap="8px">
      <SettingsFieldLabel>الخيارات</SettingsFieldLabel>

      {options.map(
        (
          option: FieldArrayWithId<any, "questions", "id">,
          optionIndex: number
        ) => (
          <Stack key={option.id} direction="row" alignItems="center" gap="4px">
            <Controller
              control={control}
              name={`questions.${index}.options.${optionIndex}.value`}
              defaultValue=""
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  placeholder={`الخيار ${optionIndex + 1}`}
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                  disabled={readOnly}
                />
              )}
            />

            {readOnly ? null : (
              <IconButton
                type="button"
                onClick={() => handleRemoveOption(optionIndex)}
                disabled={!canRemoveOption}
                sx={{ flexShrink: 0 }}
              >
                <SvgColor width={20} src="/assets/images/icons/delete.svg" />
              </IconButton>
            )}
          </Stack>
        )
      )}

      {readOnly ? null : (
        <Button
          startIcon={
            <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
          }
          type="button"
          onClick={() => onAddOption()}
          sx={{ alignSelf: "flex-start" }}
        >
          إضافة خيار
        </Button>
      )}
    </Stack>
  );
}
