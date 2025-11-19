import DateInput from "@/Components/DateInput";
import TimeInput from "@/Components/TimeInput";
import CustomInput from "@Components/CustomInput";
import FileInput from "@Components/FileInput/FileInput";
import { Box, Button, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TDeputyGovernorMeetingRequestForm } from "../deputyGovernorMeetings.type";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function DeputyGovernorMeetingRequestForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const {
    control,
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<TDeputyGovernorMeetingRequestForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="اسم الموظف"
            placeholder="اسم الموظف"
            {...register("employee_name")}
            helperText={errors?.employee_name?.message}
            error={!!errors?.employee_name?.message}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="employee_number"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="رقم الموظف"
                placeholder="EPD-0000"
                {...field}
                helperText={errors?.employee_number?.message}
                error={!!errors?.employee_number?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="job_title"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="المسمى الوظيفي"
                placeholder="المسمى الوظيفي"
                {...field}
                helperText={errors?.job_title?.message}
                error={!!errors?.job_title?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="hired_at"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ التعيين"
                required
                helperText={errors?.hired_at?.message}
                error={!!errors?.hired_at?.message}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="الموقع"
            placeholder="الموقع"
            {...register("location")}
            helperText={errors?.location?.message}
            error={!!errors?.location?.message}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="رقم الجوال "
            placeholder="رقم الجوال "
            {...register("phone")}
            helperText={errors?.phone?.message}
            error={!!errors?.phone?.message}
          />
        </Grid>
        <Grid size={12}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              موضوع المقابلة <span style={{ color: "red" }}>*</span>
            </Typography>
            <Controller
              name="interview_topic"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  placeholder="موضوع المقابلة"
                  {...field}
                  sx={{ height: "56px" }}
                />
              )}
            />
          </Box>
        </Grid>
        <Box sx={{ display: "flex", flexDirection: "column", width: 1 }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            حدد موعد المقابلة
            <span style={{ color: "red" }}> *</span>
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="interview_started_at"
                control={control}
                render={({ field }) => (
                  <TimeInput
                    {...field}
                    label="الوقت من"
                    required
                    helperText={errors?.interview_started_at?.message}
                    error={!!errors?.interview_started_at}
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="interview_ended_at"
                control={control}
                render={({ field }) => (
                  <TimeInput
                    {...field}
                    label="الوقت إلى"
                    required
                    helperText={errors?.interview_ended_at?.message}
                    error={!!errors?.interview_ended_at}
                  />
                )}
              />
            </Grid>
          </Grid>
        </Box>
        <Grid size={{ xs: 12 }}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              وصف الطلب
              <span style={{ color: "red" }}> *</span>
            </Typography>
            <Controller
              name="interview_reason"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  placeholder="اكتب وصفًا مختصرًا "
                  rows={4}
                  multiline
                  {...field}
                />
              )}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FileInput
            id="attachments"
            label="المرفقات (PDF, PNG, JPG)"
            control={control}
            errorMessage={errors?.attachments?.message}
            multiple
            accept={{
              "application/pdf": [".pdf"],
              "image/*": [".png", ".jpg", ".jpeg"],
            }}
            setDeletedFiles={(id: number) =>
              setValue("deleted_attachment_ids", [
                ...(watch("deleted_attachment_ids") || []),
                id,
              ])
            }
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
