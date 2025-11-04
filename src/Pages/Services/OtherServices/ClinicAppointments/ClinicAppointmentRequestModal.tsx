import CustomInput from "@Components/CustomInput";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { Box, Button, Chip, Grid, Typography } from "@mui/material";
import useToaster from "@utils/hooks/useSnackbar";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

interface ClinicAppointmentData {
  id?: string;
  requestNumber?: string;
  created_at?: string;
  appointment_date?: string;
  appointment_time?: string;
  reason?: string;
  status?: string;
}

interface FormValues {
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
}

type Props = {
  open: boolean;
  onClose: () => void;
  data?: ClinicAppointmentData | null;
  isEdit?: boolean;
  isViewOnly?: boolean;
};

export default function ClinicAppointmentRequestModal({
  open,
  onClose,
  data = null,
  isEdit = false,
  isViewOnly = false,
}: Props) {
  const toast = useToaster();
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      appointmentDate: "",
      appointmentTime: "09:00",
      reason: "",
    },
  });

  useEffect(() => {
    if (data && (isEdit || isViewOnly)) {
      reset({
        appointmentDate: data.appointment_date || "",
        appointmentTime: data.appointment_time || "09:00",
        reason: data.reason || "",
      });
    } else {
      reset({
        appointmentDate: "",
        appointmentTime: "09:00",
        reason: "",
      });
    }
  }, [data, isEdit, isViewOnly, reset]);

  const onSubmit = handleSubmit(() => {
    if (isEdit) {
      toast.success({
        title: "تم تحديث الطلب بنجاح",
        msg: "تم تحديث طلب حجز الموعد.",
      });
    } else {
      toast.success({
        title: "تم إرسال الطلب بنجاح",
        msg: "تم إنشاء طلب حجز موعد.",
      });
    }
    onClose();
    reset();
  });

  const modalTitle = isViewOnly
    ? "تفاصيل طلب حجز موعد"
    : isEdit
    ? "تعديل طلب حجز موعد"
    : "طلب حجز موعد جديد";

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={modalTitle}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        (isEdit || isViewOnly) && data ? (
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography color="#6C737F">
                رقم الطلب: {data.requestNumber || "#4444"}
              </Typography>
              {data.status && (
                <Chip
                  label={data.status}
                  size="small"
                  sx={{
                    bgcolor:
                      data.status === "قيد المراجعة" ? "#FFF4E5" : "#ECFDF3",
                    color:
                      data.status === "قيد المراجعة" ? "#F79009" : "#067647",
                    fontSize: "12px",
                    height: "24px",
                    fontWeight: "800",
                  }}
                />
              )}
            </Box>
            <Typography color="#6C737F">
              تاريخ الطلب: {data.created_at || "10 أكتوبر،2025"}
            </Typography>
          </Box>
        ) : null
      }
    >
      <form onSubmit={onSubmit}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <Controller
              name="appointmentDate"
              control={control}
              render={({ field }) => (
                <CustomInput
                  type="date"
                  fullWidth
                  label="تاريخ حجز الموعد"
                  disabled={isViewOnly}
                  required={!isViewOnly}
                  {...field}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Controller
              name="appointmentTime"
              control={control}
              render={({ field }) => (
                <CustomInput
                  type="time"
                  dir="ltr"
                  fullWidth
                  label="وقت حجز الموعد"
                  disabled={isViewOnly}
                  required={!isViewOnly}
                  {...field}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Controller
              name="reason"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  multiline
                  rows={4}
                  label="سبب الحجز"
                  placeholder="هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة"
                  disabled={isViewOnly}
                  required={!isViewOnly}
                  {...field}
                />
              )}
            />
          </Grid>

          {/* Action Buttons */}
          <Grid size={{ xs: 12 }}>
            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
              {!isViewOnly && (
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  sx={{
                    bgcolor: "#067647",
                    "&:hover": {
                      bgcolor: "#055a37",
                    },
                  }}
                >
                  {isEdit ? "تعديل" : "إرسال"}
                </Button>
              )}
              <Button
                variant="outlined"
                fullWidth
                onClick={() => {
                  onClose();
                  reset();
                }}
                sx={{
                  borderColor: "#D0D5DD",
                  color: "#344054",
                  "&:hover": {
                    borderColor: "#98A2B3",
                    bgcolor: "#F9FAFB",
                  },
                }}
              >
                إغلاق
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </CustomModal>
  );
}
