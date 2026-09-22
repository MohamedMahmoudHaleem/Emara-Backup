import { Button, IconButton, Stack, TextField } from "@mui/material";
import { useEffect } from "react";
import { Controller, useFieldArray } from "react-hook-form";
import * as yup from "yup";

import { SvgColor } from "@/Components/SvgColor";

import { SettingsFieldLabel } from "../components/settings-panel-fields";
import type {
  InputCapability,
  OptionsKey,
  SettingsSectionProps,
} from "./types";

const MIN_OPTIONS = 2;
const OPTION_MAX_LENGTH = 255;

/**
 * The option list behind the choice inputs. An input that just became
 * option-based (a text question switched to multiple choice, say) starts with
 * two rows to fill in.
 */
function OptionsSection({ control, index }: SettingsSectionProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `inputs.${index}.metadata`,
  });

  useEffect(() => {
    if (fields.length === 0) {
      append([{ value: "" }, { value: "" }]);
    }
  }, [append, fields.length]);

  const canRemoveOption = fields.length > MIN_OPTIONS;

  return (
    <Stack gap="8px">
      <SettingsFieldLabel>الخيارات</SettingsFieldLabel>

      {fields.map((option, optionIndex) => (
        <Stack key={option.id} direction="row" alignItems="center" gap="4px">
          <Controller
            control={control}
            name={`inputs.${index}.metadata.${optionIndex}.value`}
            defaultValue=""
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                value={field.value ?? ""}
                fullWidth
                placeholder={`الخيار ${optionIndex + 1}`}
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <IconButton
            type="button"
            onClick={() => remove(optionIndex)}
            disabled={!canRemoveOption}
            sx={{ flexShrink: 0 }}
          >
            <SvgColor width={20} src="/assets/images/icons/delete.svg" />
          </IconButton>
        </Stack>
      ))}

      <Button
        startIcon={
          <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
        }
        type="button"
        onClick={() => append({ value: "" }, { shouldFocus: false })}
        sx={{ alignSelf: "flex-start" }}
      >
        إضافة خيار
      </Button>
    </Stack>
  );
}

export const optionsCapability: InputCapability = {
  key: "options",
  createDefaults: () => ({ metadata: [{ value: "" }, { value: "" }] }),
  schemaFields: () => ({
    metadata: yup
      .array()
      .of(
        yup.object({
          value: yup
            .string()
            .trim()
            .max(OPTION_MAX_LENGTH, "نص الخيار طويل للغاية")
            .required("نص الخيار مطلوب"),
        }),
      )
      .min(MIN_OPTIONS, "يجب إضافة خيارين على الأقل")
      .default([])
      .required(),
  }),
  toPayload: (config, input, payload) => {
    const settings = config as { payloadKey: OptionsKey };
    payload[settings.payloadKey] = input.metadata
      .map((option) => option.value?.trim())
      .filter((value): value is string => Boolean(value));
  },
  fromResponse: (config, response, formValue) => {
    const settings = config as { payloadKey: OptionsKey };
    formValue.metadata = (response[settings.payloadKey] ?? []).map((value) => ({
      value: value ?? "",
    }));
  },
  SettingsSection: OptionsSection,
};