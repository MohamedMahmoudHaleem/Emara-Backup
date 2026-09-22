import { Stack, TextField, Typography } from "@mui/material";
import { Controller, useWatch, type Control } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import type { CreateFormFormValues } from "../../types/forms.type";
import { CAPABILITIES, capabilityEntries } from "../capabilities";
import { getInputType, type InputTypeSpec } from "../input-types";
import { SettingsField, SettingsSwitchRow } from "./settings-panel-fields";

type InputSettingsPanelProps = {
  control: Control<CreateFormFormValues>;
  index: number;
};

function InputTypeTag({ spec }: { spec?: InputTypeSpec }) {
  if (!spec) {
    return null;
  }

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="center"
      gap="4px"
      sx={{
        height: 24,
        px: "8px",
        borderRadius: "4px",
        backgroundColor: "rgba(239, 248, 255, 1)",
        border: "1px solid rgba(178, 221, 255, 1)",
      }}
    >
      <SvgColor width={14} src={spec.icon} color="rgba(24, 73, 169, 1)" />
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 500,
          lineHeight: "18px",
          color: "rgba(24, 73, 169, 1)",
          whiteSpace: "nowrap",
        }}
      >
        {spec.label}
      </Typography>
    </Stack>
  );
}

/**
 * Settings for the selected input. Sections come from the capabilities the
 * type declares in `input-types.ts`, so a type only shows the settings it
 * understands — and this component never changes when a new capability is
 * added.
 */
export function InputSettingsPanel({ control, index }: InputSettingsPanelProps) {
  const spec = getInputType(
    useWatch({ control, name: `inputs.${index}.type` }),
  );

  return (
    <Stack
      gap="20px"
      sx={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        p: "16px",
      }}
    >
      <Typography
        sx={{
          fontSize: 20,
          fontWeight: 700,
          lineHeight: "30px",
          color: "rgba(22, 22, 22, 1)",
        }}
      >
        إعدادات عنصر النموذج
      </Typography>

      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography
          sx={{
            fontSize: 16,
            lineHeight: "24px",
            color: "rgba(22, 22, 22, 1)",
          }}
        >
          نوع العنصر
        </Typography>

        <InputTypeTag spec={spec} />
      </Stack>

      <Controller
        control={control}
        name={`inputs.${index}.label`}
        defaultValue=""
        render={({ field, fieldState }) => (
          <SettingsField label="عنوان العنصر">
            <TextField
              {...field}
              value={field.value ?? ""}
              fullWidth
              placeholder="أدخل عنوان العنصر"
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message}
            />
          </SettingsField>
        )}
      />

      {capabilityEntries(spec?.capabilities).map(([key, config]) => {
        const Section = CAPABILITIES[key].SettingsSection;

        return (
          <Section key={key} control={control} index={index} config={config} />
        );
      })}

      <Controller
        control={control}
        name={`inputs.${index}.is_required`}
        defaultValue={false}
        render={({ field }) => (
          <SettingsSwitchRow
            label="العنصر مطلوب"
            checked={Boolean(field.value)}
            onChange={field.onChange}
          />
        )}
      />
    </Stack>
  );
}