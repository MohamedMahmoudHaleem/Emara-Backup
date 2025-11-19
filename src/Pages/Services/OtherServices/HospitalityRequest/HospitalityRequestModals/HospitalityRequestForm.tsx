import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { Box, Button, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { THospitalityRequestForm } from "../hospitalityRequest.type";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function HospitalityRequestForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext<THospitalityRequestForm>();
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="reserved_at.date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ الضيافة"
                required
                helperText={errors.reserved_at?.date?.message}
                error={!!errors.reserved_at?.date}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="reserved_at.time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت الضيافة"
                required
                helperText={errors?.reserved_at?.time?.message}
                error={!!errors?.reserved_at?.time}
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
