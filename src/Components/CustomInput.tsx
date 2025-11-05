import {
  InputLabel,
  TextField,
  type TextFieldProps,
  Typography,
} from "@mui/material";
import { forwardRef, type Ref } from "react";

type Props = TextFieldProps<"outlined" | "standard" | "filled"> & {
  isDisabled?: boolean;
};

export default forwardRef(function CustomInput(
  {
    label,
    variant = "outlined",
    disabled = false,
    isDisabled = false,
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined
) {
  return (
    <>
      <InputLabel style={{ marginBottom: 8 }}>
        <Typography variant="body2" color="text.primary">
          {label}
        </Typography>
      </InputLabel>
      <TextField
        ref={ref}
        variant={variant}
        disabled={isDisabled}
        slotProps={{
          ...props?.slotProps,
          input: {
            ...props?.slotProps?.input,
            readOnly: disabled,
          },
        }}
        {...props}
      />
    </>
  );
});
