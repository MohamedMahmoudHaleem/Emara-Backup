import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import {
  Controller,
  useWatch,
  type Control,
  type UseFormSetValue,
} from "react-hook-form";

import { SvgColor } from "@/Components/SvgColor";

import { type QuestionTypeValue } from "../../types/questionnaires.type";
import { getQuestionTypeMeta } from "../questionnaire-form.constants";
import { QuestionFileSettings } from "./QuestionFileSettings";
import { QuestionOptionsList } from "./QuestionOptionsList";
import { QuestionScaleSettings } from "./QuestionScaleSettings";
import { SettingsField, SettingsSwitchRow } from "./settings-panel-fields";
import { useQuestionItem } from "./use-question-item";

type QuestionSettingsPanelProps = {
  control: Control<any>;
  index: number;
  setValue: UseFormSetValue<any>;
};

function QuestionTypeTag({ type }: { type?: QuestionTypeValue }) {
  const meta = getQuestionTypeMeta(type);

  if (!meta) {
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
      <SvgColor width={14} src={meta.icon} color="rgba(24, 73, 169, 1)" />
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 500,
          lineHeight: "18px",
          color: "rgba(24, 73, 169, 1)",
          whiteSpace: "nowrap",
        }}
      >
        {meta.label}
      </Typography>
    </Stack>
  );
}

export function QuestionSettingsPanel({
  control,
  index,
  setValue,
}: QuestionSettingsPanelProps) {
  const {
    questionType,
    options,
    addOption,
    removeOption,
    shouldRenderOptions,
    allowSpecificTypesValue,
    fileDefaults,
    scaleDefaults,
    fileTypeOptions,
    maxFileCountOptions,
    maxFileSizeOptions,
    scaleFromOptions,
    scaleToOptions,
    currentScaleSettings,
  } = useQuestionItem({ control, index, setValue });

  const paragraph = useWatch({
    control,
    name: `questions.${index}.placeholder`,
  }) as string | undefined;

  // The field stays open once revealed, and starts open when editing a
  // question that already has a paragraph.
  const [paragraphOpen, setParagraphOpen] = useState(() =>
    Boolean(paragraph?.trim()),
  );

  const supportsParagraph = questionType === "paragraph";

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

        <QuestionTypeTag type={questionType as QuestionTypeValue} />
      </Stack>

      <Controller
        control={control}
        name={`questions.${index}.question_name`}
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

      {questionType === "dropdown_list" ? (
        <Controller
          control={control}
          name={`questions.${index}.placeholder`}
          defaultValue=""
          render={({ field, fieldState }) => (
            <SettingsField label="النص الإرشادي للعنصر (اختياري)">
              <TextField
                {...field}
                value={field.value ?? ""}
                fullWidth
                placeholder="أدخل النص الإرشادي للعنصر"
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            </SettingsField>
          )}
        />
      ) : null}

      {supportsParagraph ? (
        paragraphOpen ? (
          <Controller
            control={control}
            name={`questions.${index}.placeholder`}
            defaultValue=""
            render={({ field, fieldState }) => (
              <SettingsField label="الفقرة">
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="أدخل الفقرة"
                  error={Boolean(fieldState.error)}
                  helperText={fieldState.error?.message}
                />
              </SettingsField>
            )}
          />
        ) : (
          <Button
            type="button"
            onClick={() => setParagraphOpen(true)}
            startIcon={
              <SvgColor
                width={20}
                src="/assets/images/icons/questionnaire/add.svg"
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
        )
      ) : null}

      {shouldRenderOptions ? (
        <QuestionOptionsList
          control={control}
          index={index}
          questionType={questionType}
          options={options}
          onAddOption={addOption}
          onRemoveOption={removeOption}
        />
      ) : null}

      {questionType === "file_upload" ? (
        <QuestionFileSettings
          control={control}
          index={index}
          allowSpecificTypesValue={allowSpecificTypesValue}
          fileDefaults={fileDefaults}
          fileTypeOptions={fileTypeOptions}
          maxFileCountOptions={maxFileCountOptions}
          maxFileSizeOptions={maxFileSizeOptions}
        />
      ) : null}

      {questionType === "linear_scale" ? (
        <QuestionScaleSettings
          control={control}
          index={index}
          scaleDefaults={scaleDefaults}
          scaleFromOptions={scaleFromOptions}
          scaleToOptions={scaleToOptions}
          currentScaleSettings={currentScaleSettings}
        />
      ) : null}

      <Box>
        <Controller
          control={control}
          name={`questions.${index}.is_required`}
          defaultValue={false}
          render={({ field }) => (
            <SettingsSwitchRow
              label="العنصر مطلوب"
              checked={Boolean(field.value)}
              onChange={field.onChange}
            />
          )}
        />
      </Box>
    </Stack>
  );
}
