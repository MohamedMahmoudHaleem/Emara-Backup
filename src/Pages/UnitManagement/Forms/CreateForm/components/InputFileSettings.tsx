import {
  Box,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { Controller, useWatch, type Control } from "react-hook-form";

import CustomCheckbox from "@/Components/CustomCheckbox";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

import type { CreateFormFormValues } from "../../types/forms.type";
import { getDefaultFileSettings } from "../input-types";
import { SettingsField, SettingsSwitchRow } from "./settings-panel-fields";

const MAX_FILE_COUNT_OPTIONS = [1, 2, 3, 5, 10];

const MAX_FILE_SIZE_OPTIONS = [
  { label: "1", value: 1048576 },
  { label: "2", value: 2097152 },
  { label: "3", value: 3145728 },
  { label: "5", value: 5242880 },
  { label: "10", value: 10485760 },
];

const FILE_SETTINGS_DEFAULTS = getDefaultFileSettings();

type InputFileSettingsProps = {
  control: Control<CreateFormFormValues>;
  index: number;
};

export function InputFileSettings({
  control,
  index,
}: InputFileSettingsProps) {
  const { enums } = useEnums();
  const fileTypeOptions = enums?.forms?.inputs?.option_file_type ?? [];

  const allowSpecificTypesValue = Boolean(
    useWatch({
      control,
      name: `inputs.${index}.file_settings.allowSpecificTypes`,
    }),
  );

  return (
    <Stack gap="20px">
      <Stack gap="12px">
        <Controller
          control={control}
          name={`inputs.${index}.file_settings.allowSpecificTypes`}
          defaultValue={FILE_SETTINGS_DEFAULTS.allowSpecificTypes}
          render={({ field }) => (
            <SettingsSwitchRow
              label="السماح بأنواع ملفات محددة"
              checked={Boolean(field.value)}
              onChange={field.onChange}
            />
          )}
        />

        {allowSpecificTypesValue ? (
          <Controller
            control={control}
            name={`inputs.${index}.file_settings.allowedTypes`}
            defaultValue={FILE_SETTINGS_DEFAULTS.allowedTypes}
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
        name={`inputs.${index}.file_settings.maxFiles`}
        defaultValue={FILE_SETTINGS_DEFAULTS.maxFiles}
        render={({ field, fieldState }) => (
          <SettingsField label="الحد الأقصى لعدد الملفات">
            <TextField
              {...field}
              select
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
            >
              {MAX_FILE_COUNT_OPTIONS.map((count) => (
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
        name={`inputs.${index}.file_settings.maxFileSize`}
        defaultValue={FILE_SETTINGS_DEFAULTS.maxFileSize}
        render={({ field, fieldState }) => (
          <SettingsField label="الحد الأقصى لحجم الملفات">
            <TextField
              {...field}
              select
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
            >
              {MAX_FILE_SIZE_OPTIONS.map((size) => (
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
