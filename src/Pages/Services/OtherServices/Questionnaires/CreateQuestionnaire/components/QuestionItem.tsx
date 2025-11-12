import { useEffect, useRef } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  IconButton,
  Input,
  MenuItem,
  Radio,
  Stack,
  Switch,
  TextField,
} from "@mui/material";
import { Control, Controller, useFieldArray, useWatch } from "react-hook-form";
import { RichTextEditor } from "@/Components/RichTextEditor";
import { SvgColor } from "@/Components/SvgColor";
import DateInput from "@/Components/DateInput";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
type QuestionTypeOption = {
  value: string;
  label: string;
};

type QuestionItemProps = {
  control: Control<any>;
  index: number;
  questionTypes: QuestionTypeOption[];
  disableRemove: boolean;
  onDuplicate: () => void;
  onRemove: () => void;
};

export function QuestionItem({
  control,
  index,
  questionTypes,
  disableRemove,
  onDuplicate,
  onRemove,
}: QuestionItemProps) {
  const textPreviewContent =
    "<p dir='rtl' style='text-align: right;'>الوصف</p>";

  const type = useWatch({
    control,
    name: `questions.${index}.type`,
  });

  const {
    fields: options,
    append,
    remove,
    replace,
  } = useFieldArray({
    control,
    name: `questions.${index}.options`,
  });

  const shouldRenderOptions = [
    "multiple_choice",
    "select",
    "checkboxes",
  ].includes(type);

  const optionsLength = options.length;

  const previousTypeRef = useRef(type);

  useEffect(() => {
    if (previousTypeRef.current === type) {
      return;
    }

    previousTypeRef.current = type;

    if (shouldRenderOptions) {
      replace([{ value: "" }, { value: "" }]);
      return;
    }

    replace([]);
  }, [replace, shouldRenderOptions, type]);

  useEffect(() => {
    if (!shouldRenderOptions) {
      return;
    }

    if (optionsLength >= 2) {
      return;
    }

    const missingOptions = 2 - optionsLength;
    Array.from({ length: missingOptions }).forEach(() =>
      append({ value: "" }, { shouldFocus: false })
    );
  }, [append, optionsLength, shouldRenderOptions]);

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
          <Controller
            control={control}
            name={`questions.${index}.question_name`}
            defaultValue=""
            render={({ field, fieldState }) => (
              <Box width="100%">
                <Input
                  {...field}
                  value={field.value ?? ""}
                  fullWidth
                  placeholder="صيغة السؤال"
                  disableUnderline
                  sx={{
                    borderBottom: "none",
                    fontWeight: "600",
                    color: "rgba(22, 22, 22, 1)",
                    "& input::placeholder": {
                      color: "rgba(22, 22, 22, 1)",
                      opacity: 1,
                    },
                  }}
                />
                {fieldState.error && (
                  <FormHelperText
                    sx={{ color: "error.main", textAlign: "right" }}
                  >
                    {fieldState.error.message}
                  </FormHelperText>
                )}
              </Box>
            )}
          />

          <Controller
            control={control}
            name={`questions.${index}.type`}
            defaultValue="text"
            render={({ field }) => (
              <TextField
                {...field}
                select
                sx={{
                  width: 220,
                }}
              >
                {questionTypes.map((questionType) => (
                  <MenuItem key={questionType.value} value={questionType.value}>
                    {questionType.label}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Stack>

        {shouldRenderOptions ? (
          <Box>
            <Stack spacing={1}>
              {options.map((option, optionIndex) => (
                <Stack
                  key={option.id}
                  direction="row"
                  alignItems="center"
                  spacing={1}
                >
                  {type === "multiple_choice" ? <Radio disabled /> : null}

                  {type === "checkboxes" ? <Checkbox disabled /> : null}

                  <Controller
                    control={control}
                    name={`questions.${index}.options.${optionIndex}.value`}
                    defaultValue=""
                    render={({ field, fieldState }) => (
                      <Box width="100%">
                        <Input
                          {...field}
                          value={field.value ?? ""}
                          fullWidth
                          placeholder={`الخيار ${optionIndex + 1}`}
                          error={Boolean(fieldState.error)}
                          disableUnderline
                          sx={{
                            borderBottom: "none",
                            fontWeight: "600",
                            color: "rgba(22, 22, 22, 1)",
                            "& .MuiInputBase-input": {
                              pb: 0,
                            },
                            "& input::placeholder": {
                              color: "rgba(22, 22, 22, 1)",
                              opacity: 1,
                            },
                          }}
                        />
                        {fieldState.error && (
                          <FormHelperText
                            sx={{ color: "error.main", textAlign: "right" }}
                          >
                            {fieldState.error.message}
                          </FormHelperText>
                        )}
                      </Box>
                    )}
                  />

                  <IconButton
                    type="button"
                    onClick={() => remove(optionIndex)}
                    disabled={options.length <= 2}
                  >
                    <SvgColor
                      width={20}
                      src="/assets/images/icons/delete.svg"
                    />
                  </IconButton>
                </Stack>
              ))}
            </Stack>

            <Button
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              sx={{ mt: 2 }}
              type="button"
              onClick={() => append({ value: "" }, { shouldFocus: false })}
            >
              إضافة خيار
            </Button>
          </Box>
        ) : null}

        {type === "text" ? (
          <RichTextEditor
            initialContent={textPreviewContent}
            editable={false}
            minHeight={120}
          />
        ) : null}

        {type === "date" ? <DateInput isDisabled={true} /> : null}

        {type === "time" ? (
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
            <TimePicker disabled value={null} />
          </LocalizationProvider>
        ) : null}
      </Stack>

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="end"
        gap={2.5}
        sx={{ mt: 3 }}
      >
        <Controller
          control={control}
          name={`questions.${index}.is_required`}
          render={({ field }) => (
            <FormControlLabel
              sx={{ flexDirection: "row-reverse" }}
              control={
                <Switch
                  {...field}
                  checked={Boolean(field.value)}
                  onChange={(event) => field.onChange(event.target.checked)}
                />
              }
              label="متطلب"
            />
          )}
        />

        <IconButton type="button" onClick={onDuplicate}>
          <SvgColor width={20} src="/assets/images/icons/copy.svg" />
        </IconButton>

        <IconButton type="button" onClick={onRemove} disabled={disableRemove}>
          <SvgColor width={20} src="/assets/images/icons/delete.svg" />
        </IconButton>
      </Stack>
    </Box>
  );
}
