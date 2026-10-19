import { Box, Button, InputLabel, Typography } from "@mui/material";
import {
  DatePicker,
  DatePickerProps,
  LocalizationProvider,
  PickersActionBarProps,
  usePickerActionsContext,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Day, format } from "date-fns";
import { ar } from "date-fns/locale";
import { forwardRef, useEffect, useMemo, useRef, type Ref } from "react";
import { ObjectSchema } from "yup";
import { SvgColor } from "./SvgColor";
import { AdapterMomentHijri } from "@mui/x-date-pickers/AdapterMomentHijri";

export type TCalendarType = "gregorian" | "hijri";

type Props = DatePickerProps & {
  isDisabled?: boolean;
  schema?: ObjectSchema<any>;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  calendarType?: TCalendarType;
};

const arWithSundayStart = {
  ...ar,
  options: {
    ...ar.options,
    weekStartsOn: 0 as Day,
  },
};

function CustomActionBar(props: PickersActionBarProps) {
  const { acceptValueChanges, cancelValueChanges } = usePickerActionsContext();

  return (
    <Box {...props} sx={{ ...props?.sx, p: 2, borderTop: "1px solid #CBD5E1" }}>
      {props.actions?.includes("accept") && (
        <Button variant="contained" sx={{ mr: 1 }} onClick={acceptValueChanges}>
          تأكيد
        </Button>
      )}
      {props.actions?.includes("cancel") && (
        <Button variant="outlined" onClick={cancelValueChanges}>
          إلغاء
        </Button>
      )}
    </Box>
  );
}

export default forwardRef(function DateInput(
  {
    label,
    disabled = false,
    isDisabled = false,
    required,
    helperText,
    error,
    value,
    onChange,
    minDate,
    maxDate,
    disablePast = true,
    calendarType = "gregorian",
    ...props
  }: Props,
  ref: Ref<HTMLInputElement> | undefined,
) {
  const localizationProps = useMemo(() => {
    if (calendarType === "hijri") return { dateAdapter: AdapterMomentHijri };
    else {
      return { dateAdapter: AdapterDateFns, adapterLocale: arWithSundayStart };
    }
  }, [calendarType]);

  const isHijri = calendarType === "hijri";

  const hijriAdapter = useMemo(() => new AdapterMomentHijri(), []);

  const toHijriMoment = (val: unknown) => {
    if (val == null || val === "") return null;
    if (typeof (val as { isValid?: unknown })?.isValid === "function") {
      return val;
    }
    return hijriAdapter.date(val as any);
  };

  const pickerValue: any = isHijri ? toHijriMoment(value) : value || null;
  const pickerMinDate: any = isHijri ? toHijriMoment(minDate) : minDate;
  const pickerMaxDate: any = isHijri ? toHijriMoment(maxDate) : maxDate;

  const handleChange = (newValue: unknown, context: unknown) => {
    const result =
      isHijri &&
      newValue &&
      typeof (newValue as { toDate?: unknown }).toDate === "function"
        ? (newValue as { toDate: () => Date }).toDate()
        : newValue;
    onChange?.(result as any, context as any);
  };

  const prevCalendarType = useRef(calendarType);
  useEffect(() => {
    if (prevCalendarType.current !== calendarType) {
      prevCalendarType.current = calendarType;
      onChange?.(null as any, {} as any);
    }
  }, [calendarType, onChange]);

  const pickerKey = useMemo(() => `date-input-${calendarType}`, [calendarType]);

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
      <LocalizationProvider
        dateAdapter={localizationProps?.dateAdapter as any}
        adapterLocale={localizationProps?.adapterLocale}
      >
        <DatePicker
          key={pickerKey}
          ref={ref}
          readOnly={disabled}
          disabled={isDisabled}
          value={pickerValue}
          onChange={handleChange}
          minDate={pickerMinDate}
          maxDate={pickerMaxDate}
          disablePast={disablePast}
          dayOfWeekFormatter={(date) => format(date, "EEE", { locale: ar })}
          closeOnSelect={isHijri ? false : false}
          {...props}
          slots={{
            openPickerIcon: () => (
              <img width={"100%"} src="/assets/images/icons/calendar.svg" />
            ),
            actionBar: CustomActionBar,
            leftArrowIcon: (props) => (
              <Box
                {...props}
                sx={{ ...props?.sx, maxWidth: "17.5px", rotate: "180deg" }}
                component={SvgColor}
                src="/assets/images/icons/arrow-right.svg"
                alt=""
              />
            ),
            rightArrowIcon: (props) => (
              <Box
                {...props}
                sx={{ ...props?.sx, maxWidth: "17.5px" }}
                component={SvgColor}
                src="/assets/images/icons/arrow-right.svg"
                alt=""
              />
            ),
            switchViewIcon: (props) => (
              <Box
                {...props}
                sx={{ ...props?.sx, maxWidth: "9px" }}
                component={SvgColor}
                src="/assets/images/icons/arrow-down.svg"
                alt=""
              />
            ),
          }}
          slotProps={{
            nextIconButton: {
              sx: { color: "#161616", width: "40px", height: "40px" },
            },
            previousIconButton: {
              sx: { color: "#161616", width: "40px", height: "40px" },
            },
            switchViewButton: {
              sx: { color: "#161616", width: "16px", height: "16px" },
            },
            layout: { sx: { minHeight: "unset" } },
            actionBar: {
              actions: ["cancel", "accept"],
            },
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
