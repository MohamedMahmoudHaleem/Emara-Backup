import { FormHelperText, Input, Stack } from "@mui/material";
import { Control, Controller } from "react-hook-form";

const sharedInputSx = {
  p: 0,
  color: "rgba(22, 22, 22, 1)",
  "& .MuiInputBase-input": {
    p: 0,
  },
  "& .MuiInputBase-input::placeholder": {
    color: "rgba(22, 22, 22, 1)",
    opacity: 1,
  },
  // View mode disables the inputs; keep the text at full contrast since the
  // whole point of that page is reading it.
  "& .MuiInputBase-input.Mui-disabled": {
    color: "rgba(22, 22, 22, 1)",
    WebkitTextFillColor: "rgba(22, 22, 22, 1)",
  },
};

export default function MainInformation({
  control,
  readOnly = false,
}: {
  control: Control<any>;
  readOnly?: boolean;
}) {
  return (
    <Stack
      gap="8px"
      sx={{
        background: "#fff",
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
              value={field.value ?? ""}
              placeholder="اسم الإستبيان"
              fullWidth
              multiline
              disableUnderline
              disabled={readOnly}
              sx={{
                ...sharedInputSx,
                fontSize: 20,
                fontWeight: 700,
                lineHeight: "30px",
              }}
            />
            {fieldState.error && (
              <FormHelperText sx={{ color: "error.main", m: 0 }}>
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
            <Input
              {...field}
              value={field.value ?? ""}
              placeholder="الوصف العام للإستبيان"
              fullWidth
              multiline
              disableUnderline
              disabled={readOnly}
              sx={{
                ...sharedInputSx,
                fontSize: 16,
                fontWeight: 400,
                lineHeight: "24px",
              }}
            />
            {fieldState.error && (
              <FormHelperText sx={{ color: "error.main", m: 0 }}>
                {fieldState.error.message}
              </FormHelperText>
            )}
          </>
        )}
      />
    </Stack>
  );
}
