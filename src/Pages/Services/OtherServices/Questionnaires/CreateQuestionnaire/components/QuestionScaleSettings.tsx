import { MenuItem, Stack, TextField, Typography } from "@mui/material";
import { Controller } from "react-hook-form";

import { type QuestionScaleSettingsProps } from "./question-item.types";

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
    <Stack spacing={2}>
      <Typography sx={{ fontWeight: 600 }}>نطاق التقييم</Typography>

      <Controller
        control={control}
        name={`questions.${index}.scale_settings.from`}
        defaultValue={scaleDefaults.from}
        render={({ field, fieldState }) => (
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="body1" width="100%">
              من
            </Typography>
            <TextField
              {...field}
              select
              value={field.value ?? scaleDefaults.from}
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
              disabled={readOnly}
              sx={{ width: "220px" }}
            >
              {scaleFromOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        )}
      />

      <Controller
        control={control}
        name={`questions.${index}.scale_settings.to`}
        defaultValue={scaleDefaults.to}
        render={({ field, fieldState }) => {
          const fromValue = currentScaleSettings?.from ?? scaleDefaults.from;

          return (
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="body1" width="100%">
                إلى
              </Typography>
              <TextField
                {...field}
                select
                value={field.value ?? scaleDefaults.to}
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                disabled={readOnly}
                sx={{ width: "220px" }}
              >
                {scaleToOptions
                  .filter((option) => option > fromValue)
                  .map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
              </TextField>
            </Stack>
          );
        }}
      />
    </Stack>
  );
}
