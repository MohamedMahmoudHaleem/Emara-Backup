import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TWebExAppRequestForm } from "../WebExAppTypes";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function WebExAppRequestForm({
  btnText = "إرسال",
  onClose,
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext<TWebExAppRequestForm>();
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <CustomInput
                required
                fullWidth
                label="عنوان الاجتماع"
                placeholder="عنوان الاجتماع"
                {...field}
                sx={{ height: "56px" }}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="meeting_at.date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                required
                label="تاريخ الاجتماع"
                helperText={
                  errors.meeting_at?.date?.message || errors.meeting_at?.message
                }
                error={!!errors.meeting_at?.date || !!errors.meeting_at?.message}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="meeting_at.time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                required
                label="وقت الاجتماع"
                helperText={
                  errors.meeting_at?.time?.message || errors.meeting_at?.message
                }
                error={!!errors.meeting_at?.time || !!errors.meeting_at?.message}
                sx={{ width: "fullWidth" }}
                disablePast={
                  watch("meeting_at.date") &&
                  watch("meeting_at.date")?.toDateString() ===
                    new Date().toDateString()
                }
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
