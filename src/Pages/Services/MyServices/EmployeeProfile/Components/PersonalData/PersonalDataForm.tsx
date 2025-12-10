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
      toast.success({ msg: "تم تحديث رقم الجوال بنجاح" });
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
          <Box sx={{ mt: 2, mb: 2, display: "flex", gap: "1rem" }}>
            <Box
              sx={{
                bgcolor: "bg.secondary",
                width: "40px",
                height: "40px",
                borderRadius: "100px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                style={{ marginTop: ".3rem" }}
                src={`/assets/images/icons/user.svg`}
                alt=""
              />
            </Box>
            <Box>
              <Typography
                component="h4"
                sx={{
                  fontWeight: 700,
                  fontSize: "18px",
                  color: "#161616",
                  mb: 1,
                }}
              >
                البيانات الشخصية
              </Typography>
              <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
                البيانات الشخصية الخاصة بالموظف
              </Typography>
            </Box>
          </Box>

          {!isEditing && (
            <Button
              style={{
                background: "#1B8354",
                color: "#fff",
                textDecoration: "none",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: ".5rem",
                borderRadius: "4px",
                padding: "10px 16px",
              }}
              onClick={() => setIsEditing(true)}
            >
              <img
                style={{ marginTop: ".3rem" }}
                src={`/assets/images/icons/pen.svg`}
                alt=""
                width={16}
              />{" "}
              تحديث البيانات
            </Button>
          )}
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="رقم الهوية"
              value={userData?.national_id || ""}
              disabled
            />
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="اسم الموظف"
              value={userData?.name || ""}
              disabled
            />
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <DateInput
              label="تاريخ الميلاد"
              disabled
              value={new Date(userData?.birthdate?.string || "")}
              sx={{ width: "fullWidth" }}
            />
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="العنوان الوطني للموظف"
              value={userData?.nationality?.label || ""}
              disabled
            />
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="محل الإقامة"
              value={userData?.address || ""}
              disabled
            />
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <DateInput
              label="تاريخ إصدار الهوية"
              disabled
              value={new Date(userData?.national_id_issued_at?.string || "")}
              sx={{ width: "fullWidth" }}
            />
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  label="رقم الجوال"
                  {...field}
                  helperText={errors?.phone?.message as string}
                  error={!!errors?.phone}
                />
              )}
            />
          </Grid>
        </Grid>

        {isEditing && (
          <Box sx={{ mt: 4, display: "flex", gap: "1rem" }}>
            <Button
              variant="contained"
              type="submit"
              disabled={isPending}
              sx={{ px: "2rem" }}
              loading={isPending}
            >
              {"حفظ التعديل"}
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                reset({ phone: userData?.phone || "" });
                setIsEditing(false);
              }}
              disabled={isPending}
              sx={{
                px: "2rem",
                bgcolor: "transparent",
                border: "solid 1px #D2D6DB",
                color: "#000",
              }}
            >
              إلغاء
            </Button>
          </Box>
        )}
      </Box>
    </form>
  );
}
