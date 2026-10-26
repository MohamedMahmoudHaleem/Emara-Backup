import TimeInput from "@/Components/TimeInput";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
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
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<TDeputyGovernorMeetingRequestForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Controller
            name="interview_topic"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="موضوع المقابلة"
                required
                placeholder="موضوع المقابلة"
                {...field}
                sx={{ height: "56px" }}
                error={!!errors?.interview_topic}
                helperText={errors?.interview_topic?.message}
              />
            )}
          />
        </Grid>
        <Box sx={{ display: "flex", flexDirection: "column", width: 1 }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            حدد موعد المقابلة
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="interview_started_at"
                control={control}
                render={({ field }) => (
                  <TimeInput
                    disablePast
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
                    disablePast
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
          <Controller
            name="interview_reason"
            control={control}
            render={({ field }) => (
              <CustomInput
                label="وصف الطلب"
                required
                fullWidth
                placeholder="اكتب وصفًا مختصرًا "
                rows={4}
                multiline
                {...field}
                error={!!errors?.interview_reason}
                helperText={errors?.interview_reason?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FileInput
            id="attachments"
            control={control}
            errorMessage={errors?.attachments?.[0]?.message}
            multiple
            accept={ACCEPTED_FILE_TYPES}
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
