import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import FileInput from "@/Components/FileInput/FileInput";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TMaintenanceRequestForm } from "../maintenance.type";
interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
}
export default function MaintenanceRequestForm({
  onClose,
  btnText = "إرسال",
  btnClick,
}: Props) {
  const { control, register } = useFormContext<TMaintenanceRequestForm>();
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="اسم الموظف"
            placeholder="اسم الموظف"
            {...register("employee_name")}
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
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="hired_at"
            control={control}
            render={({ field }) => (
              <CustomInput
                type="date"
                fullWidth
                label="تاريخ التعيين"
                {...field}
              />
            )}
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
                options={[
                  { label: "الجهاز الشخصي", value: "personal_device" },
                  { label: "الجهاز العام", value: "other" },
                ]}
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
                options={[
                  { label: "عادية", value: "normal" },
                  { label: "عاجلة", value: "urgent" },
                ]}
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
                multiline
                {...field}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FileInput
            id="attachments"
            label="المرفقات (PDF, PNG, JPG)"
            control={control}
            accept={{
              "application/pdf": [".pdf"],
              "image/*": [".png", ".jpg", ".jpeg"],
            }}
            required={false}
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
