import {
  Box,
  MenuItem,
  Radio,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
import type { ComponentType } from "react";
import type { Control } from "react-hook-form";

import CustomCheckbox from "@/Components/CustomCheckbox";
import DateInput from "@/Components/DateInput";
import FileInput from "@/Components/FileInput/FileInput";
import { SvgColor } from "@/Components/SvgColor";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

import type {
  CreateFormFormValues,
  InputFormValue,
  InputOptionFormValue,
  InputTypeValue,
} from "../../types/forms.type";

const BYTES_IN_MB = 1048576;

export type InputPreviewProps = {
  control: Control<CreateFormFormValues>;
  input: InputFormValue;
};

const optionLabel = (option: InputOptionFormValue, optionIndex: number) =>
  option?.value?.trim() ? option.value : `الخيار ${optionIndex + 1}`;

function TextPreview({ input }: InputPreviewProps) {
  return (
    <TextField
      disabled
      fullWidth
      multiline
      rows={3}
      placeholder={input.placeholder ?? ""}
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
  );
}

function OptionsPreview({
  input,
  controlType,
}: InputPreviewProps & { controlType: "radio" | "checkbox" }) {
  return (
    <Stack gap="8px">
      {(input.metadata ?? []).map((option, optionIndex) => (
        <Stack
          key={optionIndex}
          direction="row"
          alignItems="center"
          gap="8px"
        >
          {controlType === "radio" ? (
            <Radio disabled sx={{ p: 0 }} />
          ) : (
            <CustomCheckbox isDisabled sx={{ p: 0 }} />
          )}
          <Typography sx={{ fontSize: 16 }}>
            {optionLabel(option, optionIndex)}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

const RadioPreview = (props: InputPreviewProps) => (
  <OptionsPreview {...props} controlType="radio" />
);

const CheckboxPreview = (props: InputPreviewProps) => (
  <OptionsPreview {...props} controlType="checkbox" />
);

function SelectPreview({ input }: InputPreviewProps) {
  return (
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
              {input.placeholder?.trim() ?? ""}
            </Box>
          ),
        },
      }}
    >
      {(input.metadata ?? []).map((option, optionIndex) => (
        <MenuItem key={optionIndex} value={option?.value ?? ""}>
          {optionLabel(option, optionIndex)}
        </MenuItem>
      ))}
    </TextField>
  );
}

/**
 * Builds the drop-zone hint from the input's file settings so the preview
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

function FilePreview({ control, input }: InputPreviewProps) {
  const { enums } = useEnums();

  const fileTypeOptions: Array<{ value: string; label: string }> =
    enums?.forms?.inputs?.option_file_type ?? [];
  const settings = input.file_settings;

  const allowedTypeLabels = settings?.allowSpecificTypes
    ? (settings.allowedTypes ?? []).map(
        (value) =>
          fileTypeOptions.find((option) => option.value === value)?.label ??
          value,
      )
    : [];

  return (
    <FileInput
      id="attachments"
      multiple
      control={control}
      errorMessage={""}
      accept={ACCEPTED_FILE_TYPES}
      disabled
      hint={buildFileHint({
        maxFiles: settings?.maxFiles,
        maxFileSize: settings?.maxFileSize,
        allowedTypeLabels,
      })}
    />
  );
}

function DatePreview() {
  return <DateInput isDisabled />;
}

function TimePreview() {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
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
  );
}

/**
 * One preview per input type. The `Record` is exhaustive, so a new
 * `InputTypeValue` will not compile until its preview is written here.
 */
const INPUT_PREVIEWS: Record<InputTypeValue, ComponentType<InputPreviewProps>> =
  {
    text: TextPreview,
    textarea: TextPreview,
    select: SelectPreview,
    radio: RadioPreview,
    checkbox: CheckboxPreview,
    file: FilePreview,
    date: DatePreview,
    time: TimePreview,
  };

export function InputPreview(props: InputPreviewProps) {
  const Preview = INPUT_PREVIEWS[props.input.type];

  return Preview ? <Preview {...props} /> : null;
}
