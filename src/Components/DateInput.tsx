import { InputLabel, Typography } from "@mui/material";
import {
  DatePicker,
  DatePickerProps,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
import { forwardRef, type Ref } from "react";
import { FieldError } from "react-hook-form";
import { ObjectSchema } from "yup";

type Props = DatePickerProps & {
  isDisabled?: boolean;
  schema?: ObjectSchema<any>;
  required?: boolean;
  helperText?: string | FieldError;
  error?: boolean;
};

export default forwardRef(function DateInput(
  {
    label,
    disabled = false,
    isDisabled = false,
    required,
    helperText,
    error,
    value,
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined
) {
  return (
    <>
      <InputLabel style={{ marginBottom: 8 }}>
        <Typography variant="body2" color="text.primary">
          {required && (
            <Typography component="span" color="error" ml={0.5}>
              *
            </Typography>
          )}
          {label}
        </Typography>
      </InputLabel>
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
        <DatePicker
          ref={ref}
          readOnly={disabled}
          disabled={isDisabled}
          value={value || null}
          {...props}
          slots={{
            openPickerIcon: () => (
              <img width={"100%"} src="/assets/images/icons/calendar.svg" />
            ),
          }}
          slotProps={{
            inputAdornment: { sx: { ml: 0, mr: 1 } },
            openPickerButton: { sx: { p: 0, width: "20px", height: "20px" } },
            textField: {
              //hot fix but will remove later
              helperText:
                typeof helperText === "string"
                  ? helperText
                  : helperText?.message,
              startAdornment: null,
              error,
              size: "small",
              fullWidth: true,
              variant: "outlined",
              sx: {
                minHeight: "40px",
                "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline": {
                  border: "1px solid #9DA4AE",
                  borderBottom: "2px solid #0D121C",
                },
                "&:hover .MuiPickersOutlinedInput-notchedOutline": {
                  border: "1px solid #9DA4AE",
                  borderBottom: "2px solid #0D121C",
                },
              },
            },
          }}
        />
      </LocalizationProvider>
    </>
  );
});
