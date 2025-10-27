import {
  InputLabel,
  TextField,
  type TextFieldProps,
  Typography,
} from "@mui/material";
import { forwardRef, type Ref } from "react";

export default forwardRef(function CustomInput(
  {
    label,
    variant = "outlined",
    ...props
  }: TextFieldProps<"outlined" | "standard" | "filled">,
  ref: Ref<HTMLInputElement> | undefined
) {
  return (
    <>
      <InputLabel style={{ marginBottom: 8 }}>
        <Typography variant="body2" color="text.primary">
          {label}
        </Typography>
      </InputLabel>
      <TextField ref={ref} variant={variant} {...props}  />
    </>
  );
});
