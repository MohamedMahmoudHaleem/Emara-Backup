import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import { editProfileService } from "@/services/profile";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Grid, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";

const schema = yup.object({
  phone: yup
    .string()
    .trim()
    .required("رقم الجوال مطلوب")
    .matches(/^\+?\d+$/, "رقم الجوال غير صالح")
    .min(8, "رقم الجوال غير صالح")
    .max(15, "رقم الجوال غير صالح"),
});

type Props = { userData: TObject };

export default function PersonalDataForm({ userData }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(false);

  const {
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      phone: userData?.phone || "",
    },
    disabled: !isEditing,
  });
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return await editProfileService({
        sendData: formData,
      });
    },
    onSuccess: () => {
      toast.success({
        title: "تم حفظ التغييرات بنجاح!",
        msg: "تم تحديث البيانات الشخصية",
      });
      queryClient.invalidateQueries({ queryKey: ["get-personal-data"] });
      setIsEditing(false);
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ أثناء التحديث" });
    },
  });

  return (
    <form onSubmit={onSubmit}>
      <Box>
        <Box
          sx={{
            justifyContent: "space-between",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Typography
            component="h4"
            sx={{ fontWeight: 700, fontSize: "20px", my: 2 }}
          >
            البيانات الشخصية
          </Typography>

          {!isEditing && (
            <Button
              variant="contained"
              onClick={() => setIsEditing(true)}
              startIcon={
                <img src={`/assets/images/icons/pen.svg`} alt="" width={16} />
              }
            >
              تحديث البيانات
            </Button>
          )}

          {isEditing && (
            <Box sx={{ display: "flex", gap: "1rem" }}>
              <Button
                variant="contained"
                type="submit"
                disabled={isPending}
                sx={{ px: "2rem" }}
                loading={isPending}
              >
                حفظ التغييرات
              </Button>
              <Button
                variant="outlined"
                onClick={() => {
                  reset({ phone: userData?.phone || "" });
                  setIsEditing(false);
                }}
                disabled={isPending}
                sx={{ px: "2rem" }}
              >
                إلغاء
              </Button>
            </Box>
          )}
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <CustomInput
              fullWidth
              label="رقم الهوية"
              value={userData?.national_id || ""}
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <CustomInput
              fullWidth
              label="اسم الموظف"
              value={userData?.name || ""}
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <DateInput
              label="تاريخ الميلاد"
              disabled
              value={
                userData?.birthday?.string
                  ? new Date(userData?.birthday?.string)
                  : undefined
              }
              sx={{ width: "fullWidth" }}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <CustomInput
              fullWidth
              label="العنوان الوطني للموظف"
              value={userData?.address || ""}
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  label="رقم الجوال"
                  required={!field?.disabled}
                  {...field}
                  helperText={errors?.phone?.message as string}
                  error={!!errors?.phone}
                />
              )}
            />
          </Grid>
        </Grid>
      </Box>
    </form>
  );
}
