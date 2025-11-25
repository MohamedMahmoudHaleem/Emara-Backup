import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import DateInput from "@/Components/DateInput";
import FileInput from "@/Components/FileInput/FileInput";
import { Box, Button, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TWorkCardRequestForm } from "../workCard.type";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function WorkCardRequestForm({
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
  } = useFormContext<TWorkCardRequestForm>();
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
                label="تاريخ التعيين"
                {...field}
                helperText={errors?.hired_at?.message}
                error={!!errors?.hired_at?.message}
              />
            )}
          />
        </Grid>
        <Grid size={12}>
          <Box>
            <Typography variant="body2">
              نوع الطلب <span style={{ color: "red" }}>*</span>
            </Typography>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <CustomSelect
                  {...field}
                  options={[
                    { label: "إصدار بطاقة عمل", value: "create_new" },
                    { label: "تجديد بطاقة عمل", value: "renewal" },
                    { label: "أستبدال بطاقة عمل", value: "replacement" },
                  ]}
                  helperText={errors?.type?.message}
                  error={!!errors?.type?.message}
                />
              )}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="وصف الطلب"
                placeholder="اكتب وصفًا مختصرًا للطلب"
                rows={4}
                multiline
                {...field}
                helperText={errors?.description?.message}
                error={!!errors?.description?.message}
              />
            )}
          />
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
