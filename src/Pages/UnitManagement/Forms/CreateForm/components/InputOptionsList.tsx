import { Button, IconButton, Stack, TextField } from "@mui/material";
import { useEffect } from "react";
import { Controller, useFieldArray, type Control } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import type { CreateFormFormValues } from "../../types/forms.type";
import { SettingsFieldLabel } from "./settings-panel-fields";

const MIN_OPTIONS = 2;

type InputOptionsListProps = {
  control: Control<CreateFormFormValues>;
  index: number;
};

export function InputOptionsList({ control, index }: InputOptionsListProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `inputs.${index}.options`,
  });

  // An input that just became option-based (a text question switched to
  // multiple choice, say) starts with two rows to fill in.
  useEffect(() => {
    if (fields.length === 0) {
      append([{ value: "" }, { value: "" }]);
    }
  }, [append, fields.length]);

  const canRemoveOption = fields.length > MIN_OPTIONS;

  return (
    <Stack gap="8px">
      <SettingsFieldLabel>الخيارات</SettingsFieldLabel>

      {fields.map((option, optionIndex) => (
        <Stack key={option.id} direction="row" alignItems="center" gap="4px">
          <Controller
            control={control}
            name={`inputs.${index}.options.${optionIndex}.value`}
            defaultValue=""
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                value={field.value ?? ""}
                fullWidth
                placeholder={`الخيار ${optionIndex + 1}`}
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <IconButton
            type="button"
            onClick={() => remove(optionIndex)}
            disabled={!canRemoveOption}
            sx={{ flexShrink: 0 }}
          >
            <SvgColor width={20} src="/assets/images/icons/delete.svg" />
          </IconButton>
        </Stack>
      ))}

      <Button
        startIcon={
          <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
        }
        type="button"
        onClick={() => append({ value: "" }, { shouldFocus: false })}
        sx={{ alignSelf: "flex-start" }}
      >
        إضافة خيار
      </Button>
    </Stack>
  );
}
