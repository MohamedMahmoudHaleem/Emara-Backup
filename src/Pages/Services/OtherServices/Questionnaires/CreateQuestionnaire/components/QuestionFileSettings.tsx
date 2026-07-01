import {
  Box,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Controller } from "react-hook-form";

import { type QuestionFileSettingsProps } from "./question-item.types";
import CustomCheckbox from "@/Components/CustomCheckbox";

export function QuestionFileSettings({
  control,
  index,
  allowSpecificTypesValue,
  fileDefaults,
  fileTypeOptions,
  maxFileCountOptions,
  maxFileSizeOptions,
  readOnly = false,
}: QuestionFileSettingsProps) {
  return (
    <Stack spacing={2}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <span>السماح بأنواع محددة من الملفات</span>
        <Controller
          control={control}
          name={`questions.${index}.file_settings.allowSpecificTypes`}
          defaultValue={fileDefaults.allowSpecificTypes}
          render={({ field }) => (
            <FormControlLabel
              sx={{
                flexDirection: "row-reverse",
                justifyContent: "flex-end",
                width: "fit-content",
              }}
              disabled={readOnly}
              control={
                <Switch
                  {...field}
                  checked={Boolean(field.value)}
                  onChange={(event) => field.onChange(event.target.checked)}
                  disabled={readOnly}
                />
              }
              label=""
            />
          )}
        />
      </Stack>

      {allowSpecificTypesValue ? (
        <Controller
          control={control}
          name={`questions.${index}.file_settings.allowedTypes`}
          defaultValue={fileDefaults.allowedTypes}
          render={({ field, fieldState }) => (
            <Box sx={{ mt: "0.5 !important" }}>
              <FormGroup sx={{ gap: 2 }}>
                {fileTypeOptions.map(
                  (option: { value: string; label: string }) => {
                    const checked = (field.value ?? []).includes(option.value);

                    return (
                      <FormControlLabel
                        sx={{ mr: 0, gap: 1.5 }}
                        key={option.value}
                        disabled={readOnly}
                        control={
                          <CustomCheckbox
                            checked={checked}
                            sx={{ p: 0 }}
                            onChange={(event) => {
                              if (event.target.checked) {
                                field.onChange([
                                  ...(field.value ?? []),
                                  option.value,
                                ]);
                                return;
                              }

                              field.onChange(
                                (field.value ?? []).filter(
                                  (value: string) => value !== option.value,
                                ),
                              );
                            }}
                          />
                        }
                        label={option.label}
                      />
                    );
                  }
                )}
              </FormGroup>
              {fieldState.error ? (
                <FormHelperText
                  sx={{ color: "error.main", textAlign: "right" }}
                >
                  {fieldState.error.message}
                </FormHelperText>
              ) : null}
            </Box>
          )}
        />
      ) : null}

      <Stack spacing={2}>
        <Controller
          control={control}
          name={`questions.${index}.file_settings.maxFiles`}
          defaultValue={fileDefaults.maxFiles}
          render={({ field, fieldState }) => (
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="body1" width="100%">
                أقصى عدد للملفات
              </Typography>
              <TextField
                {...field}
                select
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                disabled={readOnly}
                sx={{ width: "220px" }}
              >
                {maxFileCountOptions.map((count) => (
                  <MenuItem key={count} value={count}>
                    {count}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          )}
        />

        <Controller
          control={control}
          name={`questions.${index}.file_settings.maxFileSize`}
          defaultValue={fileDefaults.maxFileSize}
          render={({ field, fieldState }) => (
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="body1" width="100%">
                أقصى حجم للملف (MB)
              </Typography>
              <TextField
                {...field}
                select
                fullWidth
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
                disabled={readOnly}
                sx={{ width: "220px" }}
              >
                {maxFileSizeOptions.map((size) => (
                  <MenuItem key={size.value} value={size.value}>
                    {size.label}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          )}
        />
      </Stack>
    </Stack>
  );
}
