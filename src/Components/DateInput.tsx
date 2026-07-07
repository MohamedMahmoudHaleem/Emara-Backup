import { InputLabel, Typography } from "@mui/material";
import {
  DatePicker,
  DatePickerProps,
  LocalizationProvider,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
import { forwardRef, type Ref } from "react";
import { ObjectSchema } from "yup";

type Props = DatePickerProps & {
  isDisabled?: boolean;
  schema?: ObjectSchema<any>;
  required?: boolean;
  helperText?: string;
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
    disablePast = true,
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined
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
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
        <DatePicker
          ref={ref}
          readOnly={disabled}
          disabled={isDisabled}
          value={value || null}
          disablePast={disablePast}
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
              startAdornment: null,
              helperText,
              error,
              size: "small",
              fullWidth: true,
              variant: "outlined",
              sx: {
                minHeight: "40px",
                "& .MuiPickersOutlinedInput-notchedOutline": {
                  border: disabled ? "1px solid #D2D6DB !important" : undefined,
                },
                "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline":
                  disabled
                    ? {
                        border: "1px solid #D2D6DB !important",
                      }
                    : {
                        border: "1px solid #9DA4AE",
                        borderBottom: "2px solid #0D121C !important",
                      },
                "&:hover .MuiPickersOutlinedInput-notchedOutline": disabled
                  ? {
                      border: "1px solid #D2D6DB !important",
                    }
                  : {
                      border: "1px solid #9DA4AE",
                      borderBottom: "2px solid #0D121C !important",
                    },
                ...(!error
                  ? {
                      "& fieldset": {
                        borderColor: "#9DA4AE !important",
                      },
                    }
                  : {}),
              },
            },
          }}
        />
      </LocalizationProvider>
    </>
  );
});
