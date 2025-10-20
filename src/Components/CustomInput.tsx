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
      <InputLabel style={{ marginBottom: 8 }}>
        <Typography variant="body2" color="text.primary">
          {label}
        </Typography>
      </InputLabel>
      <TextField variant={variant} {...props} />
    </>
  );
}
