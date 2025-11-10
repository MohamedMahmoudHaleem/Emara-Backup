import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import { SvgColor } from "@/Components/SvgColor";
import { parseTimeString } from "@/utils/helpers/parseTimeString";
import { Box, Button, Grid, Typography } from "@mui/material";
import { LocalizationProvider, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";
import { Controller, useFormContext } from "react-hook-form";
import { THospitalityRequestForm } from "../HospitalityRequest.type";

const TimerIcon = () => {
  return (
    <SvgColor
      src="/public/assets/images/icons/timing.svg"
      width={18}
      color="black"
    />
  );
};
interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
}
export default function HospitalityRequestForm({
  onClose,
  btnText = "إرسال",
  btnClick,
}: Props) {
  const {
    control,
    // register,
    formState: { errors },
  } = useFormContext<THospitalityRequestForm>();
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="hospitality_date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ الضيافة"
                required
                helperText={errors?.hospitality_date?.message}
                error={!!errors?.hospitality_date?.message}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box>
            <Typography variant="body2">
              وقت الضيافة <span style={{ color: "red" }}>*</span>
            </Typography>
            <Controller
              name="hospitality_time"
              control={control}
              render={({ field: { value, onChange, ...field } }) => {
                // Convert string to Date for TimePicker
                const dateValue = value ? parseTimeString(value) : null;
                return (
                  <LocalizationProvider
                    dateAdapter={AdapterDateFns}
                    adapterLocale={ar}
                  >
                    <TimePicker
                      {...field}
                      ampm={true}
                      value={dateValue}
                      onChange={(newValue) => {
                        if (
                          newValue &&
                          newValue instanceof Date &&
                          !isNaN(newValue.getTime())
                        ) {
                          const hours = newValue.getHours();
                          const minutes = newValue.getMinutes();
                          const period = hours >= 12 ? "PM" : "AM";
                          const displayHours = hours % 12 || 12;
                          const displayMinutes = minutes
                            .toString()
                            .padStart(2, "0");
                          onChange(
                            `${displayHours}:${displayMinutes}${period}`
                          );
                        } else {
                          onChange("");
                        }
                      }}
                      slots={{
                        openPickerIcon: TimerIcon,
                      }}
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          helperText: errors?.hospitality_time?.message,
                          error: !!errors?.hospitality_time?.message,
                        },
                      }}
                    />
                  </LocalizationProvider>
                );
              }}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box>
            <Typography variant="body2">
              عدد الأشخاص <span style={{ color: "red" }}>*</span>
            </Typography>
            <Controller
              name="number_of_people"
              control={control}
              render={({ field }) => (
                <CustomInput
                  type="number"
                  fullWidth
                  {...field}
                  helperText={errors?.number_of_people?.message}
                  error={!!errors?.number_of_people?.message}
                />
              )}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Box>
            <Typography variant="body2">
              سبب الضيافة <span style={{ color: "red" }}>*</span>
            </Typography>
            <Controller
              name="reason_for_hospitality"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  placeholder="هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة|"
                  rows={4}
                  multiline
                  {...field}
                  helperText={errors?.reason_for_hospitality?.message}
                  error={!!errors?.reason_for_hospitality?.message}
                />
              )}
            />
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        {btnClick ? (
          <Button
            type="button"
            variant="contained"
            fullWidth
            onClick={btnClick}
            key="btn"
          >
            {btnText}
          </Button>
        ) : (
          <Button type="submit" variant="contained" fullWidth>
            {btnText}
          </Button>
        )}
        {onClose && (
          <Button onClick={onClose} variant="outlined" fullWidth>
            إغلاق
          </Button>
        )}
      </Box>
    </>
  );
}
