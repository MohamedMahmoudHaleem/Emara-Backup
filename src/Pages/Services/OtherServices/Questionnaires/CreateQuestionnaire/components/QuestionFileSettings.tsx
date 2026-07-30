import {
  Box,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { Controller } from "react-hook-form";

import CustomCheckbox from "@/Components/CustomCheckbox";

import { type QuestionFileSettingsProps } from "./question-item.types";
import { SettingsField, SettingsSwitchRow } from "./settings-panel-fields";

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
    <Stack gap="20px">
      <Stack gap="12px">
        <Controller
          control={control}
          name={`questions.${index}.file_settings.allowSpecificTypes`}
          defaultValue={fileDefaults.allowSpecificTypes}
          render={({ field }) => (
            <SettingsSwitchRow
              label="السماح بأنواع ملفات محددة"
              checked={Boolean(field.value)}
              onChange={field.onChange}
              disabled={readOnly}
            />
          )}
        />

        {allowSpecificTypesValue ? (
          <Controller
            control={control}
            name={`questions.${index}.file_settings.allowedTypes`}
            defaultValue={fileDefaults.allowedTypes}
            render={({ field, fieldState }) => (
              <Box>
                <FormGroup>
                  {fileTypeOptions.map(
                    (option: { value: string; label: string }) => {
                      const checked = (field.value ?? []).includes(
                        option.value,
                      );

                      return (
                        <FormControlLabel
                          sx={{
                            m: 0,
                            justifyContent: "start",
                            flexDirection: "row",
                            "& .MuiFormControlLabel-label": {
                              fontSize: 16,
                              fontWeight: 500,
                              lineHeight: "24px",
                              color: "rgba(31, 42, 55, 1)",
                            },
                          }}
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
                    },
                  )}
                </FormGroup>
                {fieldState.error ? (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {fieldState.error.message}
                  </FormHelperText>
                ) : null}
              </Box>
            )}
          />
        ) : null}
      </Stack>

      <Controller
        control={control}
        name={`questions.${index}.file_settings.maxFiles`}
        defaultValue={fileDefaults.maxFiles}
        render={({ field, fieldState }) => (
          <SettingsField label="الحد الأقصى لعدد الملفات">
            <TextField
              {...field}
              select
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
              disabled={readOnly}
            >
              {maxFileCountOptions.map((count) => (
                <MenuItem key={count} value={count}>
                  {count}
                </MenuItem>
              ))}
            </TextField>
          </SettingsField>
        )}
      />

      <Controller
        control={control}
        name={`questions.${index}.file_settings.maxFileSize`}
        defaultValue={fileDefaults.maxFileSize}
        render={({ field, fieldState }) => (
          <SettingsField label="الحد الأقصى لحجم الملفات">
            <TextField
              {...field}
              select
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
              disabled={readOnly}
            >
              {maxFileSizeOptions.map((size) => (
                <MenuItem key={size.value} value={size.value}>
                  {size.label}MB
                </MenuItem>
              ))}
            </TextField>
          </SettingsField>
        )}
      />
    </Stack>
  );
}
