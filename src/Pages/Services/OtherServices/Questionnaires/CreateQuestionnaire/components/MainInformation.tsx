import { Box, FormHelperText, Input } from "@mui/material";

import { RichTextEditor } from "@/Components/RichTextEditor";
import { Control, Controller } from "react-hook-form";

export default function MainInformation({
  control,
  readOnly = false,
}: {
  control: Control<any>;
  readOnly?: boolean;
}) {
  return (
    <Box
      sx={{
        background: "rgba(249, 250, 251, 1)",
        borderRadius: "16px",
        p: "16px",
      }}
    >
      <Controller
        name="questionnaire_name"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <Input
              {...field}
              placeholder="اسم الإستبيان"
              fullWidth
              disableUnderline
              disabled={readOnly}
              sx={{
                borderBottom: "1px solid rgba(229, 231, 235, 1)",
                fontWeight: "600",
                color: "rgba(22, 22, 22, 1)",
                "& input::placeholder": {
                  color: "rgba(22, 22, 22, 1)",
                  opacity: 1,
                },
              }}
            />
            {fieldState.error && (
              <FormHelperText sx={{ color: "error.main", textAlign: "right" }}>
                {fieldState.error.message}
              </FormHelperText>
            )}
          </>
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <RichTextEditor
              value={field.value}
              initialContent="<p dir='rtl' style='text-align: right;'>الوصف العام للإستبيان</p>"
              onChange={field.onChange}
              minHeight={120}
              editable={!readOnly}
            />
            {fieldState.error && (
              <FormHelperText sx={{ color: "error.main", textAlign: "right" }}>
                {fieldState.error.message}
              </FormHelperText>
            )}
          </>
        )}
      />
    </Box>
  );
}
