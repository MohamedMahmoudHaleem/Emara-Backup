import { InputLabel, Typography } from "@mui/material";
import {
  LocalizationProvider,
  TimePicker,
  TimePickerProps,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
import { forwardRef, type Ref } from "react";
import { ObjectSchema } from "yup";

type Props = Omit<TimePickerProps<any>, "value" | "onChange"> & {
  isDisabled?: boolean;
  schema?: ObjectSchema<any>;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  value?: Date | null;
  onChange?: (value: Date | null) => void;
  placeholder?: string;
};

export default forwardRef(function TimeInput(
  {
    label,
    disabled = false,
    isDisabled = false,
    required,
    helperText,
    error,
    value,
    onChange,
    placeholder,
    disablePast,
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined
) {
  return (
    <>
      {label && (
        <InputLabel sx={{ mb: 1 }}>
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
        <TimePicker
          {...props}
          ref={ref}
          readOnly={disabled}
          disabled={isDisabled}
          value={value}
          onChange={onChange}
          disablePast={disablePast}
          localeText={{
            cancelButtonLabel: "إلغاء",
            okButtonLabel: "تأكيد",
          }}
          ampm
          slots={{
            openPickerIcon: () => (
              <img
                width={"100%"}
                src="/assets/images/icons/timing.svg"
                alt="time icon"
              />
            ),
          }}
          slotProps={{
            inputAdornment: { sx: { ml: 0, mr: 1 } },
            openPickerButton: { sx: { p: 0, width: 20, height: 20 } },
            textField: {
              helperText,
              placeholder,
              error,
              size: "small",
              fullWidth: true,
              variant: "outlined",
              sx: {
                minHeight: "40px",
                "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline": {
                  border: "1px solid #9DA4AE",
                  borderBottom: "2px solid #0D121C !important",
                },
                "&:hover .MuiPickersOutlinedInput-notchedOutline": {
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
