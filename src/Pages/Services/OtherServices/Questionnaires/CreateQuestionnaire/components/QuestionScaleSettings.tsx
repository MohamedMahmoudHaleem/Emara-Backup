import { MenuItem, Stack, TextField } from "@mui/material";
import { Controller } from "react-hook-form";

import { type QuestionScaleSettingsProps } from "./question-item.types";
import { SettingsField } from "./settings-panel-fields";

export function QuestionScaleSettings({
  control,
  index,
  scaleDefaults,
  scaleFromOptions,
  scaleToOptions,
  currentScaleSettings,
  readOnly = false,
}: QuestionScaleSettingsProps) {
  return (
    <Stack gap="20px">
      <Controller
        control={control}
        name={`questions.${index}.scale_settings.from`}
        defaultValue={scaleDefaults.from}
        render={({ field, fieldState }) => (
          <SettingsField label="من">
            <TextField
              {...field}
              select
              value={field.value ?? scaleDefaults.from}
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
              disabled={readOnly}
            >
              {scaleFromOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </SettingsField>
        )}
      />

      <Controller
        control={control}
        name={`questions.${index}.scale_settings.to`}
        defaultValue={scaleDefaults.to}
        render={({ field, fieldState }) => {
          const fromValue = currentScaleSettings?.from ?? scaleDefaults.from;

          return (
            <SettingsField label="إلى">
              <TextField
                {...field}
                select
                value={field.value ?? scaleDefaults.to}
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                disabled={readOnly}
              >
                {scaleToOptions
                  .filter((option) => option > fromValue)
                  .map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
              </TextField>
            </SettingsField>
          );
        }}
      />
    </Stack>
  );
}
