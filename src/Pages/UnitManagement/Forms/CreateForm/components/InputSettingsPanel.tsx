import { Stack, TextField, Typography } from "@mui/material";
import { Controller, useWatch, type Control } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import type { CreateFormFormValues } from "../../types/forms.type";
import { getInputType, type InputTypeDefinition } from "../input-types";
import { InputFileSettings } from "./InputFileSettings";
import { InputOptionsList } from "./InputOptionsList";
import { InputPlaceholderSettings } from "./InputPlaceholderSettings";
import { SettingsField, SettingsSwitchRow } from "./settings-panel-fields";

type InputSettingsPanelProps = {
  control: Control<CreateFormFormValues>;
  index: number;
};

function InputTypeTag({ definition }: { definition?: InputTypeDefinition }) {
  if (!definition) {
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
      <SvgColor width={14} src={definition.icon} color="rgba(24, 73, 169, 1)" />
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 500,
          lineHeight: "18px",
          color: "rgba(24, 73, 169, 1)",
          whiteSpace: "nowrap",
        }}
      >
        {definition.label}
      </Typography>
    </Stack>
  );
}

/**
 * Settings for the selected input. Sections come from the type's definition
 * in `input-types.ts`, so a type only shows the settings it understands.
 */
export function InputSettingsPanel({ control, index }: InputSettingsPanelProps) {
  const definition = getInputType(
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

        <InputTypeTag definition={definition} />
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

      {definition?.placeholder ? (
        <InputPlaceholderSettings
          control={control}
          index={index}
          config={definition.placeholder}
        />
      ) : null}

      {definition?.optionsKey ? (
        <InputOptionsList control={control} index={index} />
      ) : null}

      {definition?.file ? <InputFileSettings control={control} index={index} /> : null}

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
