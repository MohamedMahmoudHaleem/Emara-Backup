import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { Controller, useWatch, type Control } from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import type { CreateFormFormValues } from "../../types/forms.type";
import { type PlaceholderSettings } from "../input-types";
import { SettingsField } from "./settings-panel-fields";

const HINT_PLACEHOLDER = "أدخل النص الإرشادي للعنصر";
const PARAGRAPH_PLACEHOLDER = "أدخل الفقرة";

type InputPlaceholderSettingsProps = {
  control: Control<CreateFormFormValues>;
  index: number;
  config: PlaceholderSettings;
};

/**
 * The `placeholder` field: a hint under an input, or the paragraph body of a
 * long answer. Paragraphs stay hidden behind "إضافة فقرة" until asked for, and
 * open straight away when the input already carries one.
 */
export function InputPlaceholderSettings({
  control,
  index,
  config,
}: InputPlaceholderSettingsProps) {
  const value = useWatch({ control, name: `inputs.${index}.placeholder` });

  const [open, setOpen] = useState(
    () => !config.addable || Boolean(value?.trim()),
  );

  if (config.addable && !open) {
    return (
      <Button
        type="button"
        onClick={() => setOpen(true)}
        startIcon={
          <SvgColor
            width={20}
            src="/assets/images/icons/form/add.svg"
            color="rgba(22, 22, 22, 1)"
          />
        }
        sx={{
          alignSelf: "flex-start",
          height: 32,
          px: "12px",
          fontSize: 14,
          fontWeight: 500,
          lineHeight: "20px",
          color: "rgba(22, 22, 22, 1)",
        }}
      >
        إضافة فقرة
      </Button>
    );
  }

  return (
    <Controller
      control={control}
      name={`inputs.${index}.placeholder`}
      defaultValue=""
      render={({ field, fieldState }) => (
        <SettingsField label={config.label}>
          <TextField
            {...field}
            value={field.value ?? ""}
            fullWidth
            multiline={config.multiline}
            rows={config.multiline ? 3 : undefined}
            placeholder={
              config.multiline ? PARAGRAPH_PLACEHOLDER : HINT_PLACEHOLDER
            }
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
          />
        </SettingsField>
      )}
    />
  );
}
