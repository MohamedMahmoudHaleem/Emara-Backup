import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { Box, Button, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TMediaCoverageForm } from "../mediaCoverage.type";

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
    formState: { errors },
  } = useFormContext<TMediaCoverageForm>();
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="coverage_date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ الضيافة"
                required
                helperText={errors.coverage_date?.message}
                error={!!errors.coverage_date}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="coverage_time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت الضيافة"
                required
                helperText={errors?.coverage_time?.message}
                error={!!errors?.coverage_time}
              />
            )}
          />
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
              name="reason_for_coverage"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  placeholder="هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة|"
                  rows={4}
                  multiline
                  {...field}
                  helperText={errors?.reason_for_coverage?.message}
                  error={!!errors?.reason_for_coverage?.message}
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
