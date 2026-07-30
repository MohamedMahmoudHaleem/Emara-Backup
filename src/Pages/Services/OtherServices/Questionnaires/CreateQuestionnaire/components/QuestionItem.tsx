import {
  Box,
  IconButton,
  MenuItem,
  Radio,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
import { useFormState, useWatch } from "react-hook-form";

import CustomCheckbox from "@/Components/CustomCheckbox";
import DateInput from "@/Components/DateInput";
import FileInput from "@/Components/FileInput/FileInput";
import { SvgColor } from "@/Components/SvgColor";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

import { type QuestionItemProps } from "./question-item.types";

const BYTES_IN_MB = 1048576;

type OptionValue = { value?: string } | undefined;

/**
 * Builds the drop-zone hint from the question's file settings so the preview
 * always states the limits configured in the settings panel.
 */
function buildFileHint({
  maxFiles,
  maxFileSize,
  allowedTypeLabels,
}: {
  maxFiles?: number;
  maxFileSize?: number;
  allowedTypeLabels: string[];
}) {
  const sizeInMb = Math.round((maxFileSize ?? BYTES_IN_MB) / BYTES_IN_MB);

  let hint = `الحد الأقصى لحجم الملف المسموح به هو ${sizeInMb} ميجابايت`;

  if ((maxFiles ?? 1) > 1) {
    hint += `، ويمكن رفع حتى ${maxFiles} ملفات`;
  }

  if (allowedTypeLabels.length) {
    hint += `، وتشمل الصيغ المدعومة ${allowedTypeLabels.join(" و ")}`;
  }

  return `${hint}.`;
}

/**
 * Editing happens in the settings panel, so a question's validation errors
 * would otherwise be invisible unless it happens to be selected. Surface the
 * first message on the preview card instead.
 */
function findFirstErrorMessage(node: unknown): string | undefined {
  if (!node || typeof node !== "object") {
    return undefined;
  }

  const message = (node as { message?: unknown }).message;
  if (typeof message === "string" && message) {
    return message;
  }

  const entries = Array.isArray(node)
    ? node
    : Object.entries(node)
        .filter(([key]) => key !== "ref" && key !== "type")
        .map(([, value]) => value);

  for (const entry of entries) {
    const found = findFirstErrorMessage(entry);
    if (found) {
      return found;
    }
  }

  return undefined;
}

export function QuestionItem({
  control,
  index,
  selected = false,
  disableRemove,
  onSelect,
  onDuplicate,
  onRemove,
  readOnly = false,
}: QuestionItemProps) {
  const { enums } = useEnums();

  const { errors } = useFormState({ control, name: `questions.${index}` });
  const errorMessage = findFirstErrorMessage(
    (errors as Record<string, any>)?.questions?.[index],
  );

  const question = useWatch({ control, name: `questions.${index}` }) as
    | {
        type?: string;
        question_name?: string;
        placeholder?: string;
        is_required?: boolean;
        options?: OptionValue[];
        file_settings?: {
          allowSpecificTypes?: boolean;
          allowedTypes?: string[];
          maxFiles?: number;
          maxFileSize?: number;
        };
        scale_settings?: { from?: number; to?: number };
      }
    | undefined;

  const questionType = question?.type;
  const options = question?.options ?? [];

  const placeholderText = question?.placeholder?.trim() ?? "";

  const fileTypeOptions: Array<{ value: string; label: string }> =
    enums?.questionnaires?.questions?.option_file_type ?? [];

  const allowedTypeLabels = question?.file_settings?.allowSpecificTypes
    ? (question.file_settings.allowedTypes ?? []).map(
        (value) =>
          fileTypeOptions.find((option) => option.value === value)?.label ??
          value,
      )
    : [];

  const scaleFrom = question?.scale_settings?.from ?? 1;
  const scaleTo = question?.scale_settings?.to ?? 5;
  const scalePoints =
    scaleTo > scaleFrom
      ? Array.from({ length: scaleTo - scaleFrom + 1 }, (_, i) => scaleFrom + i)
      : [];

  const optionLabel = (option: OptionValue, optionIndex: number) =>
    option?.value?.trim() ? option.value : `الخيار ${optionIndex + 1}`;

  const fileHint = buildFileHint({
    maxFiles: question?.file_settings?.maxFiles,
    maxFileSize: question?.file_settings?.maxFileSize,
    allowedTypeLabels,
  });

  return (
    <Box
      onClick={readOnly ? undefined : onSelect}
      sx={{
        border: "2px solid",
        borderColor: errorMessage
          ? "error.main"
          : selected
            ? "rgba(22, 22, 22, 1)"
            : "rgba(229, 231, 235, 1)",
        boxShadow: selected
          ? "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)"
          : "none",
        borderRadius: "16px",
        p: "16px",
        backgroundColor: "#fff",
        cursor: readOnly ? "default" : "pointer",
      }}
    >
      <Stack gap="8px">
        {readOnly ? null : (
          <Stack direction="row" justifyContent="flex-end" gap="8px">
            <IconButton
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onDuplicate();
              }}
              sx={{ width: 32, height: 32, borderRadius: "4px" }}
            >
              <SvgColor width={20} src="/assets/images/icons/copy.svg" />
            </IconButton>

            <IconButton
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onRemove();
              }}
              disabled={disableRemove}
              sx={{ width: 32, height: 32, borderRadius: "4px" }}
            >
              <SvgColor width={20} src="/assets/images/icons/delete.svg" />
            </IconButton>
          </Stack>
        )}

        <Stack gap="12px">
          <Typography
            sx={{
              fontSize: 16,
              lineHeight: "24px",
              color: question?.question_name
                ? "rgba(22, 22, 22, 1)"
                : "rgba(108, 115, 127, 1)",
            }}
          >
            {question?.question_name || "عنوان العنصر"}
            {question?.is_required ? (
              <Box component="span" sx={{ color: "error.main", ml: "4px" }}>
                *
              </Box>
            ) : null}
          </Typography>

          {questionType === "paragraph" ? (
            <TextField
              disabled
              fullWidth
              multiline
              rows={3}
              placeholder={question?.placeholder ?? ""}
              sx={{
                // The field is disabled for preview, but the paragraph
                // inside it still has to be readable.
                "& textarea::placeholder": {
                  color: "rgba(56, 66, 80, 1)",
                  WebkitTextFillColor: "rgba(56, 66, 80, 1)",
                  opacity: 1,
                },
              }}
            />
          ) : null}

          {questionType === "multiple_choice" ? (
            <Stack gap="8px">
              {options.map((option, optionIndex) => (
                <Stack
                  key={optionIndex}
                  direction="row"
                  alignItems="center"
                  gap="8px"
                >
                  <Radio disabled sx={{ p: 0 }} />
                  <Typography sx={{ fontSize: 16 }}>
                    {optionLabel(option, optionIndex)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          ) : null}

          {questionType === "checkboxes" ? (
            <Stack>
              {options.map((option, optionIndex) => (
                <Stack key={optionIndex} direction="row" alignItems="center">
                  <CustomCheckbox isDisabled sx={{ p: 0 }} />
                  <Typography sx={{ fontSize: 16 }}>
                    {optionLabel(option, optionIndex)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          ) : null}

          {questionType === "dropdown_list" ? (
            <TextField
              select
              disabled
              fullWidth
              value=""
              slotProps={{
                select: {
                  displayEmpty: true,
                  renderValue: () => (
                    <Box
                      component="span"
                      sx={{ color: "rgba(108, 115, 127, 1)" }}
                    >
                      {placeholderText}
                    </Box>
                  ),
                },
              }}
            >
              {options.map((option, optionIndex) => (
                <MenuItem key={optionIndex} value={option?.value ?? ""}>
                  {optionLabel(option, optionIndex)}
                </MenuItem>
              ))}
            </TextField>
          ) : null}

          {questionType === "linear_scale" ? (
            <Stack direction="row" gap="16px" flexWrap="wrap">
              {scalePoints.map((point) => (
                <Stack key={point} alignItems="center">
                  <Typography sx={{ fontSize: 14 }}>{point}</Typography>
                  <Radio disabled sx={{ p: 0 }} />
                </Stack>
              ))}
            </Stack>
          ) : null}

          {questionType === "file_upload" ? (
            <FileInput
              id="attachments"
              multiple
              control={control}
              errorMessage={""}
              accept={ACCEPTED_FILE_TYPES}
              disabled
              hint={fileHint}
            />
          ) : null}

          {questionType === "date" ? <DateInput isDisabled /> : null}

          {questionType === "time" ? (
            <LocalizationProvider
              dateAdapter={AdapterDateFns}
              adapterLocale={ar}
            >
              <TimePicker
                disabled
                value={null}
                slots={{
                  openPickerIcon: () => (
                    <SvgColor
                      width={20}
                      src="/assets/images/icons/timing.svg"
                      color="rgba(22, 22, 22, 1)"
                    />
                  ),
                }}
                slotProps={{
                  inputAdornment: { sx: { ml: 0, mr: 1 } },
                  openPickerButton: {
                    sx: { p: 0, width: "20px", height: "20px" },
                  },
                  textField: {
                    size: "small",
                    fullWidth: true,
                    variant: "outlined",
                    sx: { minHeight: "40px" },
                  },
                }}
              />
            </LocalizationProvider>
          ) : null}

          {errorMessage ? (
            <Typography sx={{ fontSize: 14, color: "error.main" }}>
              {errorMessage}
            </Typography>
          ) : null}
        </Stack>
      </Stack>
    </Box>
  );
}
