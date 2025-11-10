import { InputLabel, Typography } from "@mui/material";
import {
  LocalizationProvider,
  TimePicker,
  TimePickerProps,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { forwardRef, type Ref } from "react";
import { ObjectSchema } from "yup";

type Props = Omit<TimePickerProps<any>, "value" | "onChange"> & {
  isDisabled?: boolean;
  schema?: ObjectSchema<any>;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  value?: string;
  onChange?: (value: string) => void;
};

function parseTimeString(timeStr: string): Date | null {
  const match = timeStr.match(/^(\d{1,2}):(\d{2})(AM|PM)$/i);
  if (!match) return null;

  const hours = parseInt(match[1]);
  const minutes = parseInt(match[2]);
  const period = match[3].toUpperCase();

  let hour24 = hours;
  if (period === "PM" && hours !== 12) hour24 = hours + 12;
  if (period === "AM" && hours === 12) hour24 = 0;

  const date = new Date();
  date.setHours(hour24, minutes, 0, 0);
  return date;
}

function formatTimeString(date: Date | null): string {
  if (!date || isNaN(date.getTime())) return "";
  return format(date, "h:mma").toUpperCase();
}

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
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined
) {
  const dateValue = value ? parseTimeString(value) : null;

  const handleChange = (newValue: Date | null) => {
    const formattedTime = formatTimeString(newValue);
    onChange?.(formattedTime);
  };

  return (
    <>
      <InputLabel sx={{ mb: 1 }}>
        <Typography variant="body2" color="text.primary">
          {label}
          {required && (
            <Typography component="span" color="error" ml={0.5}>
              *
            </Typography>
          )}
        </Typography>
      </InputLabel>

      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
        <TimePicker
          {...props}
          ref={ref}
          readOnly={disabled}
          disabled={isDisabled}
          value={dateValue}
          onChange={handleChange}
          ampm
          slots={{
            openPickerIcon: () => (
              <img
                width={"100%"}
                src="/public/assets/images/icons/timing.svg"
                alt="time icon"
              />
            ),
          }}
          slotProps={{
            inputAdornment: { sx: { ml: 0, mr: 1 } },
            openPickerButton: { sx: { p: 0, width: 20, height: 20 } },
            textField: {
              helperText,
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
