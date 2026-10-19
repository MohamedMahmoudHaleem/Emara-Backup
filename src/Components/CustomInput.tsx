import {
  InputLabel,
  TextField,
  Typography,
  type TextFieldProps,
} from "@mui/material";
import { forwardRef, type Ref } from "react";
import { ObjectSchema } from "yup";

type Props = TextFieldProps<"outlined" | "standard" | "filled"> & {
  isDisabled?: boolean;
  schema?: ObjectSchema<any>;
};

export default forwardRef(function CustomInput(
  {
    label,
    variant = "outlined",
    disabled = false,
    isDisabled = false,
    required,
    slotProps,
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined,
) {
  return (
    <>
      {label && (
        <InputLabel style={{ marginBottom: 8 }}>
          <Typography variant="body2" color="text.primary">
            {required && !disabled && (
              <Typography component="span" color="error" mr={0.5}>
                *
              </Typography>
            )}
            {label}
          </Typography>
        </InputLabel>
      )}
      <TextField
        ref={ref}
        variant={variant}
        disabled={isDisabled}
        slotProps={{
          ...slotProps,
          input: {
            readOnly: disabled,
            ...slotProps?.input,
          },
        }}
        {...props}
      />
    </>
  );
});
