import {
  InputLabel,
  TextField,
  Typography,
  type TextFieldProps,
} from "@mui/material";
import { forwardRef, useMemo, type Ref } from "react";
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
    schema,
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined
) {
  const isFieldRequired = useMemo(() => {
    if (!schema || !props?.name) return false;
    const fieldSchema = schema?.describe()?.fields[props?.name] as any;
    return fieldSchema?.tests?.some((test: any) => test.name === "required");
  }, [schema, props?.name]);

  return (
    <>
      <InputLabel style={{ marginBottom: 8 }}>
        <Typography variant="body2" color="text.primary">
          {isFieldRequired && (
            <Typography component="span" color="error" ml={0.5}>
              *
            </Typography>
          )}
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
