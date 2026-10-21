import CustomInput from "@/Components/CustomInput";
import { FormHelperText, Stack } from "@mui/material";
import { Control, Controller } from "react-hook-form";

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
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <CustomInput
              {...field}
              value={field.value ?? ""}
              placeholder="اسم النموذج"
              fullWidth
              multiline
              disabled={readOnly}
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
            <CustomInput
              {...field}
              value={field.value ?? ""}
              placeholder="الوصف العام للنموذج"
              fullWidth
              multiline
              disabled={readOnly}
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
