import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { IClinicForm } from "../types/clinic.type";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}

export default function ClinicForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext<IClinicForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Controller
            name="reserved_at.date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ حجز الموعد"
                disablePast
                required
                helperText={
                  errors.reserved_at?.date?.message || errors.reserved_at?.message
                }
                error={!!errors.reserved_at?.date || !!errors.reserved_at?.message}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={12}>
          <Controller
            name="reserved_at.time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت حجز الموعد"
                disablePast={
                  watch("reserved_at.date") &&
                  watch("reserved_at.date")?.toDateString() ===
                    new Date().toDateString()
                }
                required
                helperText={
                  errors?.reserved_at?.time?.message ||
                  errors.reserved_at?.message
                }
                error={
                  !!errors?.reserved_at?.time || !!errors.reserved_at?.message
                }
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
                label="سبب الحجز"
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
          <Button
            loading={isLoading}
            type="submit"
            variant="contained"
            fullWidth
          >
            {btnText}
          </Button>
        )}
        {onClose && (
          <Button
            disabled={isLoading}
            onClick={onClose}
            variant="outlined"
            fullWidth
          >
            إغلاق
          </Button>
        )}
      </Box>
    </>
  );
}
