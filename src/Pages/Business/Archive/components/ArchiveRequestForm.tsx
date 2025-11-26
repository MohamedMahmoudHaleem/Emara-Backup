import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import DateInput from "@/Components/DateInput";
import FileInput from "@/Components/FileInput/FileInput";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TArchiveRequestForm } from "../archive.types";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading?: boolean;
}

export default function ArchiveRequestForm({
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
  } = useFormContext<TArchiveRequestForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <FileInput
            id="attachment"
            label="المرفق (PDF, PNG, JPG)"
            control={control}
            required
            errorMessage={errors?.attachment?.message}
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

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="اسم الملف"
            placeholder="اسم الملف"
            required
            {...register("file_name")}
            helperText={errors?.file_name?.message}
            error={!!errors?.file_name?.message}
          />
        </Grid>

        <Grid size={12}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                label="نوع الأرشفة"
                required
                options={enums?.archives?.type}
                helperText={errors?.type?.message}
                error={!!errors?.type?.message}
              />
            )}
          />
        </Grid>

        <Grid size={12}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                label="الحالة"
                required
                options={enums?.archives?.status}
                helperText={errors?.status?.message}
                error={!!errors?.status?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="archived_at"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                value={field.value ? new Date(field.value) : null}
                label="تاريخ الأرشفة"
                required
                helperText={errors?.archived_at?.message}
                error={!!errors?.archived_at?.message}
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
                label="الوصف"
                placeholder="اكتب وصفًا مختصرًا للملف"
                rows={4}
                multiline
                {...field}
                helperText={errors?.description?.message}
                error={!!errors?.description?.message}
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
            type="submit"
            variant="contained"
            fullWidth
            loading={isLoading}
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

