import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { Box, Button, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { IHallReservationForm } from "../types/hallReservation.type";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
}

export default function HallReservationForm({
  onClose,
  btnText = "إرسال",
  btnClick,
}: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext<IHallReservationForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}></Typography>
            <Controller
              name="hall_name"
              control={control}
              render={({ field }) => (
                <CustomInput required fullWidth {...field} label="اسم القاعة" />
              )}
            />
          </Box>
        </Grid>

        <Grid size={12}>
          <Controller
            name="date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ حجز القاعة"
                required
                helperText={errors.date?.message}
                error={!!errors.date}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={12}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}></Typography>
            <Controller
              name="time"
              control={control}
              render={({ field }) => (
                <TimeInput
                  {...field}
                  label="وقت حجز القاعة"
                  required
                  helperText={errors?.time?.message}
                  error={!!errors?.time}
                />
              )}
            />
          </Box>
        </Grid>

        <Grid size={12}>
          <Controller
            name="people_count"
            control={control}
            render={({ field }) => (
              <CustomInput
                type="number"
                label="عدد الأشخاص"
                required
                fullWidth
                {...field}
                helperText={errors?.people_count?.message}
                error={!!errors?.people_count?.message}
              />
            )}
          />
        </Grid>

        <Grid size={12}>
          <Controller
            name="reason"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="سبب حجز القاعة"
                required
                rows={4}
                multiline
                {...field}
                helperText={errors?.reason?.message}
                error={!!errors?.reason?.message}
              />
            )}
          />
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
