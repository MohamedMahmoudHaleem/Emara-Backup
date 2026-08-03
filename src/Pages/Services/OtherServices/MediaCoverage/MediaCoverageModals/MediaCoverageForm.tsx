import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TMediaCoverageForm } from "../mediaCoverage.type";
interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function MediaCoverageRequestForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext<TMediaCoverageForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="coverage_at.date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ التغطية"
                required
                helperText={
                  errors.coverage_at?.date?.message ||
                  errors.coverage_at?.message
                }
                error={
                  !!errors.coverage_at?.date || !!errors?.coverage_at?.message
                }
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="coverage_at.time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت التغطية"
                required
                helperText={
                  errors?.coverage_at?.time?.message ||
                  errors.coverage_at?.message
                }
                error={
                  !!errors?.coverage_at?.time || !!errors?.coverage_at?.message
                }
                disablePast={
                  watch("coverage_at.date") &&
                  watch("coverage_at.date")?.toDateString() ===
                    new Date().toDateString()
                }
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="number_of_people"
            control={control}
            render={({ field }) => (
              <CustomInput
                type="number"
                label="عدد الأشخاص"
                required
                fullWidth
                {...field}
                helperText={errors?.number_of_people?.message}
                error={!!errors?.number_of_people?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="reason_for_coverage"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="سبب التغطية"
                required
                rows={4}
                multiline
                {...field}
                helperText={errors?.reason_for_coverage?.message}
                error={!!errors?.reason_for_coverage?.message}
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
