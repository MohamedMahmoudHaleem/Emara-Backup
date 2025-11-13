import { Box, Stack } from "@mui/material";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";

import DateInput from "@/Components/DateInput";
import { RichTextEditor } from "@/Components/RichTextEditor";
import { SvgColor } from "@/Components/SvgColor";

import { QuestionItemHeader } from "./QuestionItemHeader";
import { QuestionOptionsList } from "./QuestionOptionsList";
import { QuestionFileSettings } from "./QuestionFileSettings";
import { QuestionScaleSettings } from "./QuestionScaleSettings";
import { QuestionItemFooter } from "./QuestionItemFooter";
import { useQuestionItem } from "./use-question-item";
import { type QuestionItemProps } from "./question-item.types";

const textPreviewContent = "<p dir='rtl' style='text-align: right;'>الوصف</p>";

export function QuestionItem({
  control,
  index,
  questionTypes,
  disableRemove,
  onDuplicate,
  onRemove,
  setValue,
  readOnly = false,
}: QuestionItemProps) {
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
  } = useQuestionItem({
    control,
    index,
    setValue,
    readOnly,
  });

  return (
    <Box
      sx={{
        border: "1px solid rgba(229, 231, 235, 1)",
        borderRadius: "12px",
        p: 2,
        backgroundColor: "rgba(249, 250, 251, 1)",
      }}
    >
      <Stack spacing={2} mt={2}>
        <Stack
          direction="row"
          gap={5}
          justifyContent="space-between"
          borderBottom="1px solid rgba(229, 231, 235, 1)"
          pb={2}
        >
          <QuestionItemHeader
            control={control}
            index={index}
            questionTypes={questionTypes}
            readOnly={readOnly}
          />
        </Stack>

        {shouldRenderOptions ? (
          <QuestionOptionsList
            control={control}
            index={index}
            questionType={questionType}
            options={options}
            onAddOption={addOption}
            onRemoveOption={removeOption}
            readOnly={readOnly}
          />
        ) : null}

        {questionType === "paragraph" ? (
          <RichTextEditor
            initialContent={textPreviewContent}
            editable={false}
            minHeight={120}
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
            readOnly={readOnly}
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
            readOnly={readOnly}
          />
        ) : null}

        {questionType === "date" ? (
          <DateInput hasLabel={false} isDisabled />
        ) : null}

        {questionType === "time" ? (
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
                  startAdornment: null,
                  size: "small",
                  fullWidth: true,
                  variant: "outlined",
                  sx: {
                    minHeight: "40px",
                    "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline": {
                      border: "1px solid #9DA4AE",
                      borderBottom: "2px solid #0D121C",
                    },
                    "&:hover .MuiPickersOutlinedInput-notchedOutline": {
                      border: "1px solid #9DA4AE",
                      borderBottom: "2px solid #0D121C",
                    },
                  },
                },
              }}
            />
          </LocalizationProvider>
        ) : null}
      </Stack>

      <QuestionItemFooter
        control={control}
        index={index}
        disableRemove={disableRemove}
        onDuplicate={onDuplicate}
        onRemove={onRemove}
        readOnly={readOnly}
      />
    </Box>
  );
}
