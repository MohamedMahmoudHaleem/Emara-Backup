import {
  Box,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { Controller, useWatch } from "react-hook-form";
import * as yup from "yup";

import CustomCheckbox from "@/Components/CustomCheckbox";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

import type { InputFileSettingsFormValue } from "../../types/forms.type";
import { SettingsField, SettingsSwitchRow } from "../components/settings-panel-fields";
import type { InputCapability, SettingsSectionProps } from "./types";

export const MAX_FILE_SIZE_DEFAULT = 1048576;

export const getDefaultFileSettings = (): InputFileSettingsFormValue => ({
  allowSpecificTypes: false,
  allowedTypes: [],
  maxFiles: 1,
  maxFileSize: MAX_FILE_SIZE_DEFAULT,
});

const apiToUiFileTypeMap: Record<string, string> = {
  word: "word",
  excel: "excel",
  pdf: "pdf",
  powerpoint: "powerpoint",
  video: "video",
  audio: "audio",
  image: "image",
};

const uiToApiFileTypeMap: Record<string, string> = Object.fromEntries(
  Object.entries(apiToUiFileTypeMap).map(([apiValue, uiValue]) => [
    uiValue,
    apiValue,
  ]),
);

const convertApiFileTypeToUi = (value: string) =>
  apiToUiFileTypeMap[value] ?? value;

const convertUiFileTypeToApi = (value: string) =>
  uiToApiFileTypeMap[value] ?? value;

const mapApiFileTypesToUi = (types?: string[] | null) =>
  (types ?? [])
    .map((value) => convertApiFileTypeToUi(value))
    .filter((value): value is string => Boolean(value));

const mapUiFileTypesToApi = (types: string[]) =>
  (types ?? [])
    .map((value) => convertUiFileTypeToApi(value))
    .filter((value): value is string => Boolean(value));

const MAX_FILE_COUNT_OPTIONS = [1, 2, 3, 5, 10];

const MAX_FILE_SIZE_OPTIONS = [
  { label: "1", value: 1048576 },
  { label: "2", value: 2097152 },
  { label: "3", value: 3145728 },
  { label: "5", value: 5242880 },
  { label: "10", value: 10485760 },
];

const FILE_SETTINGS_DEFAULTS = getDefaultFileSettings();

/**
 * Attachment settings: allowed types, count and size. All file knowledge —
 * defaults, validation, API mapping and the panel — lives here, so the form
 * builder only needs `capabilities: { file: true }` on the type.
 */
function FileSection({ control, index }: SettingsSectionProps) {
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

export const fileCapability: InputCapability = {
  key: "file",
  // No createDefaults: the neutral input already carries the default settings.
  schemaFields: () => ({
    file_settings: yup
      .object({
        allowSpecificTypes: yup.boolean().default(false),
        allowedTypes: yup.array().of(yup.string().trim().required()).default([]),
        maxFiles: yup
          .number()
          .min(1, "يجب اختيار ملف واحد على الأقل")
          .max(10, "يمكن رفع 10 ملفات كحد أقصى")
          .default(1)
          .required("عدد الملفات مطلوب"),
        maxFileSize: yup
          .number()
          .default(MAX_FILE_SIZE_DEFAULT)
          .required("الحد الأقصى لحجم الملف مطلوب"),
      })
      .default(() => getDefaultFileSettings()),
  }),
  toPayload: (_config, input, payload) => {
    const allowedFileTypes = input.file_settings.allowSpecificTypes
      ? mapUiFileTypesToApi(input.file_settings.allowedTypes)
      : [];

    payload.file_options = {
      is_allow_types: Boolean(input.file_settings.allowSpecificTypes),
      types: allowedFileTypes,
      max_files: Number(input.file_settings.maxFiles),
      max_file_size: Number(input.file_settings.maxFileSize),
    };
  },
  fromResponse: (_config, response, formValue) => {
    formValue.file_settings = {
      allowSpecificTypes: Boolean(response.file_options?.is_allow_types),
      allowedTypes: response.file_options?.is_allow_types
        ? mapApiFileTypesToUi(response.file_options?.types)
        : [],
      maxFiles: Number(response.file_options?.max_files ?? 1),
      maxFileSize: Number(
        response.file_options?.max_file_size ?? MAX_FILE_SIZE_DEFAULT,
      ),
    };
  },
  SettingsSection: FileSection,
};