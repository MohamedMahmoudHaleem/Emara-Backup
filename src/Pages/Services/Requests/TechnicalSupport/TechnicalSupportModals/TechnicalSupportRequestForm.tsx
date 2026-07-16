import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import CustomInput from "@Components/CustomInput";
import CustomSelect from "@Components/CustomSelect";
import FileInput from "@Components/FileInput/FileInput";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TTechnicalSupportForm } from "../TechnicalSupport.type";

type Props = {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
};

export default function TechnicalSupportRequestForm({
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
  } = useFormContext<TTechnicalSupportForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                required
                label="نوع المشكلة"
                options={[
                  { label: "الأجهزة", value: "devices" },
                  { label: "البرمجيات", value: "software" },
                  { label: "الشبكات", value: "networks" },
                  { label: "البريد الإلكتروني", value: "email" },
                  { label: "كلمة المرور", value: "password" },
                  { label: "صلاحيات الوصول", value: "access_permissions" },
                  { label: "أخرى", value: "other" },
                ]}
                helperText={errors?.type?.message}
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
                required
                label="مستوى الأهمية"
                options={[
                  { label: "عادية", value: "normal" },
                  { label: "عاجلة", value: "urgent" },
                ]}
                helperText={errors?.level?.message}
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
