import {
  InputLabel,
  TextField,
  type TextFieldProps,
  Typography,
} from "@mui/material";

export default function CustomInput({
  label,
  variant = "outlined",
  ...props
}: TextFieldProps<"outlined" | "standard" | "filled">) {
  return (
    <>
      <InputLabel>
        <Typography color="text.primary">{label}</Typography>
      </InputLabel>
      <TextField variant={variant} {...props} />
    </>
  );
}
