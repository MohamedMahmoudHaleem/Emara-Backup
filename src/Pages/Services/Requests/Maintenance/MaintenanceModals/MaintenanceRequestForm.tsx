import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import DateInput from "@/Components/DateInput";
import FileInput from "@/Components/FileInput/FileInput";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TMaintenanceRequestForm } from "../maintenance.type";
interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function MaintenanceRequestForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
}: Props) {
  const { enums } = useEnums();
  const {
    control,
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<TMaintenanceRequestForm>();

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
                disablePast={false}
                {...field}
                helperText={errors?.hired_at?.message}
                error={!!errors?.hired_at?.message}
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
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                label="نوع الصيانة"
                options={enums?.maintenance_requests?.type}
                helperText={errors?.type?.message}
                required
                error={!!errors?.type?.message}
              />
            )}
          />
        </Grid>
        <Grid size={12}>
          <Controller
            name="level"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                label="مستوى الأهمية"
                options={enums?.maintenance_requests?.level}
                helperText={errors?.level?.message}
                required
                error={!!errors?.level?.message}
              />
            )}
          />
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
                required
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
            control={control}
            errorMessage={errors?.attachments?.message}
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
