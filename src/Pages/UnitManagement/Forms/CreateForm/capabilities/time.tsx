import { MenuItem, TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import * as yup from "yup";

import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

import { SettingsField } from "../components/settings-panel-fields";
import type { InputCapability, SettingsSectionProps } from "./types";

/**
 * Time format for a time input. The API stores it in `metadata.time` and the
 * values come from the enums endpoint (`enums.inputs.metadata.time.format`).
 */
function TimeSection({ control, index }: SettingsSectionProps) {
  const { enums } = useEnums();
  const formatOptions = enums?.inputs?.metadata?.time?.format ?? [];

  return (
    <Controller
      control={control}
      name={`inputs.${index}.time_settings.time`}
      render={({ field, fieldState }) => (
        <SettingsField label="صيغة الوقت">
          <TextField
            {...field}
            select
            fullWidth
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
          >
            {formatOptions.map((option: { value: string; label: string }) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </SettingsField>
      )}
    />
  );
}

export const timeCapability: InputCapability = {
  key: "time",
  createDefaults: () => ({ time_settings: { time: "" } }),
  schemaFields: () => ({
    time_settings: yup
      .object({
        time: yup.string().required("صيغة الوقت مطلوبة"),
      })
      .default(() => ({ time: "" })),
  }),
  toPayload: (_config, input, payload) => {
    payload.metadata = {
      ...(payload.metadata ?? {}),
      time: input.time_settings.time,
    };
  },
  fromResponse: (_config, response, formValue) => {
    formValue.time_settings = {
      time: String(response.metadata?.time ?? ""),
    };
  },
  SettingsSection: TimeSection,
};