import { Box, FormHelperText, Input, MenuItem, TextField } from "@mui/material";
import { Controller } from "react-hook-form";

import { type QuestionItemHeaderProps } from "./question-item.types";

export function QuestionItemHeader({
  control,
  index,
  questionTypes,
  readOnly = false,
}: QuestionItemHeaderProps) {
  return (
    <>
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
              disabled={readOnly}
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
            {fieldState.error ? (
              <FormHelperText sx={{ color: "error.main", textAlign: "right" }}>
                {fieldState.error.message}
              </FormHelperText>
            ) : null}
          </Box>
        )}
      />

      <Controller
        control={control}
        name={`questions.${index}.type`}
        defaultValue="paragraph"
        render={({ field }) => (
          <TextField
            {...field}
            select
            disabled={readOnly}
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
    </>
  );
}
