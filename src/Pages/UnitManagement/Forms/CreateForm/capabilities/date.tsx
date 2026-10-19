import { MenuItem, Stack, TextField } from "@mui/material";
import { parseISO, format } from "date-fns";
import { Controller, useWatch } from "react-hook-form";
import * as yup from "yup";

import DateInput from "@/Components/DateInput";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

import { SettingsField } from "../components/settings-panel-fields";
import type { InputCapability, SettingsSectionProps } from "./types";

const toDateObject = (value?: string | null) => {
  if (!value) {
    return null;
  }

  const parsed = parseISO(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

function DateSection({ control, index }: SettingsSectionProps) {
  const { enums } = useEnums();
  const calendarOptions = enums?.inputs?.metadata?.date?.calendar_type ?? [];
  const calendarType = useWatch({
    control,
    name: `inputs.${index}.date_settings.calendarType`,
  }) as "gregorian" | "hijri";

  return (
    <Stack gap="12px">
      <Controller
        control={control}
        name={`inputs.${index}.date_settings.calendarType`}
        render={({ field, fieldState }) => (
          <SettingsField label="نوع التقويم">
            <TextField
              {...field}
              select
              fullWidth
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
              onChange={(e) => field.onChange(e.target.value)}
            >
              {calendarOptions.map(
                (option: { value: string; label: string }) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ),
              )}
            </TextField>
          </SettingsField>
        )}
      />

      <Controller
        control={control}
        name={`inputs.${index}.date_settings.min`}
        render={({ field, fieldState }) => (
          <DateInput
            label="الحد الأدنى للتاريخ"
            value={toDateObject(field.value)}
            onChange={(date: Date | null) =>
              field.onChange(date ? format(date, "yyyy-MM-dd") : "")
            }
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
            disablePast={false}
            calendarType={calendarType}
          />
        )}
      />

      <Controller
        control={control}
        name={`inputs.${index}.date_settings.max`}
        render={({ field, fieldState }) => (
          <DateInput
            label="الحد الأقصى للتاريخ"
            value={toDateObject(field.value)}
            onChange={(date: Date | null) =>
              field.onChange(date ? format(date, "yyyy-MM-dd") : "")
            }
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
            calendarType={calendarType}
            disablePast={false}
          />
        )}
      />
    </Stack>
  );
}

export const dateCapability: InputCapability = {
  key: "date",
  createDefaults: () => ({
    date_settings: { min: "", max: "", calendarType: "gregorian" },
  }),
  schemaFields: () => ({
    date_settings: yup
      .object({
        min: yup.string().optional(),
        max: yup
          .string()
          .optional()
          .test(
            "max-after-min",
            "الحد الأقصى يجب أن يكون بعد أو يساوي الحد الأدنى",
            function (value) {
              const { min } = this.parent;
              if (!value || !min) {
                return true;
              }
              // Both are `Y-m-d`, so lexicographic order equals date order.
              return value >= min;
            },
          ),
        calendarType: yup.string().required("نوع التقويم مطلوب"),
      })
      .default(() => ({ min: "", max: "", calendarType: "" })),
  }),
  toPayload: (_config, input, payload) => {
    payload.metadata = {
      ...(payload.metadata ?? {}),
      min: input.date_settings.min,
      max: input.date_settings.max,
      calendar_type: input.date_settings.calendarType,
    };
  },
  fromResponse: (_config, response, formValue) => {
    formValue.date_settings = {
      min: response.metadata?.min ? String(response.metadata.min) : "",
      max: response.metadata?.max ? String(response.metadata.max) : "",
      calendarType: response.metadata?.calendar_type ?? "gregorian",
    };
  },
  SettingsSection: DateSection,
};
