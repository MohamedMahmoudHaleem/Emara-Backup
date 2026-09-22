import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { Controller, useWatch } from "react-hook-form";
import * as yup from "yup";

import { SvgColor } from "@/Components/SvgColor";

import { SettingsField } from "../components/settings-panel-fields";
import { stripHtml } from "../form.utils";
import type {
  InputCapability,
  PlaceholderSettings,
  SettingsSectionProps,
} from "./types";

const HINT_PLACEHOLDER = "أدخل النص الإرشادي للعنصر";
const PARAGRAPH_PLACEHOLDER = "أدخل الفقرة";

/** Paragraph bodies are long answers; hints are short. */
const MAX_PARAGRAPH_LENGTH = 1000;
const MAX_HINT_LENGTH = 255;

/**
 * The `placeholder` field: a hint under an input, or the paragraph body of a
 * long answer. Paragraphs stay hidden behind "إضافة فقرة" until asked for, and
 * open straight away when the input already carries one.
 */
function PlaceholderSection({ control, index, config }: SettingsSectionProps) {
  const settings = config as PlaceholderSettings;
  const value = useWatch({ control, name: `inputs.${index}.placeholder` });

  const [open, setOpen] = useState(
    () => !settings.addable || Boolean(value?.trim()),
  );

  if (settings.addable && !open) {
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
        <SettingsField label={settings.label}>
          <TextField
            {...field}
            value={field.value ?? ""}
            fullWidth
            multiline={settings.multiline}
            rows={settings.multiline ? 3 : undefined}
            placeholder={
              settings.multiline ? PARAGRAPH_PLACEHOLDER : HINT_PLACEHOLDER
            }
            error={Boolean(fieldState.error)}
            helperText={fieldState.error?.message}
          />
        </SettingsField>
      )}
    />
  );
}

export const placeholderCapability: InputCapability = {
  key: "placeholder",
  // No createDefaults: the neutral input already starts with placeholder: "".
  schemaFields: (config) => {
    const settings = config as PlaceholderSettings;
    const isParagraph = Boolean(settings.fromDescription);

    return {
      placeholder: yup
        .string()
        .trim()
        .max(
          isParagraph ? MAX_PARAGRAPH_LENGTH : MAX_HINT_LENGTH,
          isParagraph ? "الفقرة طويلة للغاية" : "النص التوضيحي طويل للغاية",
        )
        .default(""),
    };
  },
  toPayload: (_config, input, payload) => {
    if (input.placeholder?.trim()) {
      payload.placeholder = input.placeholder.trim();
    }
  },
  fromResponse: (config, response, formValue) => {
    const settings = config as PlaceholderSettings;
    // Paragraph bodies used to be saved as `description`, so fall back to it
    // for records created before the switch to `placeholder`.
    formValue.placeholder =
      response.placeholder ??
      (settings.fromDescription ? stripHtml(response.description) : "");
  },
  SettingsSection: PlaceholderSection,
};