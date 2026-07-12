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
import { SvgColor } from "./SvgColor";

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
              <SvgColor
                width={"100%"}
                src="/assets/images/icons/timing.svg"
                color="#161616"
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
                "& .MuiPickersOutlinedInput-notchedOutline": {
                  border: error
                    ? "1px solid #B42318 !important"
                    : disabled
                      ? "1px solid #D2D6DB !important"
                      : undefined,
                },
                "&:not(:active) .Mui-focused .MuiPickersOutlinedInput-notchedOutline":
                  error
                    ? {
                        borderBottom: "1px solid #B42318",
                      }
                    : disabled
                      ? {
                          border: "1px solid #D2D6DB !important",
                        }
                      : {
                          border: "1px solid #9DA4AE",
                          borderBottom: "2px solid #0D121C !important",
                        },
                "&:hover .MuiPickersOutlinedInput-notchedOutline": error
                  ? {
                      border: "1px solid #B42318 !important",
                    }
                  : disabled
                    ? {
                        border: "1px solid #9DA4AE",
                      }
                    : {
                        border: "1px solid #384250 !important",
                      },
                ...(!error
                  ? {
                      "& fieldset": {
                        borderColor: "#9DA4AE !important",
                      },
                    }
                  : {}),
                "&:not(:has(input[readonly])):active": error
                  ? {}
                  : {
                      backgroundColor: "#F3F4F6",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#9DA4AE !important",
                        borderBottom: "1px solid #9DA4AE !important",
                      },
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        height: "2px",
                        maxWidth: "112px",
                        width: "100%",
                        bottom: 0,
                        backgroundColor: "#0D121C",
                        right: "50%",
                        transform: "translate(50%, 0)",
                        zIndex: 2,
                      },
                    },
              },
            },
          }}
        />
      </LocalizationProvider>
    </>
  );
});
