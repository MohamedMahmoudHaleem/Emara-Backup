import { Stack, TextField } from "@mui/material";
import { Controller } from "react-hook-form";
import * as yup from "yup";

import { SettingsField } from "../components/settings-panel-fields";
import type { InputCapability, SettingsSectionProps } from "./types";

type LimitsConfig = { maxLimit: number };

/**
 * Answer-length limits (`min`/`max` in the input's metadata). The type picks
 * its ceiling via the config — 255 chars for a short answer, 5000 for a
 * paragraph. The cross-field checks keep `min` <= `max`.
 */
function LimitsSection({ control, index }: SettingsSectionProps) {
  return (
    <Stack gap="12px">
      <Controller
        control={control}
        name={`inputs.${index}.limits.min`}
        render={({ field, fieldState }) => (
          <SettingsField label="الحد الأدنى لعدد الأحرف">
            <TextField
              {...field}
              fullWidth
              type="number"
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
            />
          </SettingsField>
        )}
      />

      <Controller
        control={control}
        name={`inputs.${index}.limits.max`}
        render={({ field, fieldState }) => (
          <SettingsField label="الحد الأقصى لعدد الأحرف">
            <TextField
              {...field}
              fullWidth
              type="number"
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
            />
          </SettingsField>
        )}
      />
    </Stack>
  );
}

export const limitsCapability: InputCapability = {
  key: "limits",
  createDefaults: (config) => {
    const { maxLimit } = config as LimitsConfig;
    return { limits: { min: 1, max: maxLimit } };
  },
  schemaFields: (config) => {
    const { maxLimit } = config as LimitsConfig;

    return {
      limits: yup
        .object({
          min: yup
            .number()
            .typeError("يجب أن يكون رقماً")
            .integer("يجب أن يكون رقماً صحيحاً")
            .min(1, "الحد الأدنى يجب أن يكون 1 على الأقل")
            .max(
              yup.ref("max"),
              "الحد الأدنى يجب ألا يتجاوز الحد الأقصى",
            ),
          max: yup
            .number()
            .typeError("يجب أن يكون رقماً")
            .integer("يجب أن يكون رقماً صحيحاً")
            .min(yup.ref("min"), "الحد الأقصى يجب ألا يقل عن الحد الأدنى")
            .max(maxLimit, "الحد الأقصى يتجاوز المسموح"),
        })
        .default(() => ({ min: 1, max: maxLimit })),
    };
  },
  toPayload: (_config, input, payload) => {
    payload.metadata = {
      ...(payload.metadata ?? {}),
      min: Number(input.limits.min),
      max: Number(input.limits.max),
    };
  },
  fromResponse: (config, response, formValue) => {
    const { maxLimit } = config as LimitsConfig;
    formValue.limits = {
      min: Number(response.metadata?.min ?? 1),
      max: Number(response.metadata?.max ?? maxLimit),
    };
  },
  SettingsSection: LimitsSection,
};