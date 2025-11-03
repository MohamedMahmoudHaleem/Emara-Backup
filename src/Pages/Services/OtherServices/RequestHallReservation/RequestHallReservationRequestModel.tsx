import CustomInput from "@Components/CustomInput";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import useToaster from "@utils/hooks/useSnackbar";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

type FormValues = {
  hallName: string;
  reservationDate: string;
  reservationTime: string;
  numberOfPeople: string;
  reservationReason: string;
};

type RequestHallReservationDate = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  hallName?: string;
  reservationDate?: string;
  reservationTime?: string;
  numberOfPeople?: string;
  reservationReason?: string;
};
type Props = {
  open: boolean;
  onClose: () => void;
  data?: RequestHallReservationDate | null;
  isEdit?: boolean;
};
export default function RequestHallReservationRequestModel({
  open,
  onClose,
  data = null,
  isEdit = false,
}: Props) {
  const toast = useToaster();
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      hallName: "",
      reservationDate: "",
      reservationTime: "",
      numberOfPeople: "",
      reservationReason: "",
    },
  });

  useEffect(() => {
    if (data && isEdit) {
      reset({
        hallName: data.hallName || "",
        reservationDate: data.reservationDate || "",
        reservationTime: data.reservationTime || "",
        numberOfPeople: data.numberOfPeople || "",
        reservationReason: data.reservationReason || "",
      });
    } else {
      reset({
        hallName: "",
        reservationDate: "",
        reservationTime: "",
        numberOfPeople: "",
        reservationReason: "",
      });
    }
  }, [data, isEdit, reset]);
  const onSubmit = () => {
    // Here you'd send values to backend
    if (isEdit) {
      toast.success({
        title: "تم تحديث الطلب بنجاح",
        msg: "تم تحديث طلب حجز القاعة.",
      });
    } else {
      toast.success({
        title: "تم إرسال الطلب بنجاح",
        msg: "تم إنشاء طلب حجز القاعة.",
      });
    }
    onClose();
  };
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={isEdit ? "عرض طلب حجز القاعة" : "طلب حجز القاعة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        isEdit && data ? (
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
                    bgcolor: "#FFF4E5",
                    color: "#F79009",
                    fontSize: "12px",
                    height: "24px",
                    fontWeight: "800",
                  }}
                />
              )}
            </Box>
            <Typography color="#6C737F">
              تاريخ الطلب: {data.requestDate || "10 أكتوبر،2025"}
            </Typography>
          </Box>
        ) : (
          <Box>
            <Typography color="#6C737F">رقم الطلب: #4444</Typography>
            <Typography color="#6C737F">تاريخ الطلب: 10 أكتوبر،2025</Typography>
          </Box>
        )
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                اسم القاعة
              </Typography>
              <Controller
                name="hallName"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    fullWidth
                    displayEmpty
                    sx={{
                      height: "56px",
                      "& .MuiSelect-select": {
                        textAlign: "right",
                      },
                    }}
                  >
                    <MenuItem value="" disabled>
                      اختر القاعة
                    </MenuItem>
                    <MenuItem value="قاعة سمو الأمير">قاعة سمو الأمير</MenuItem>
                    <MenuItem value="قاعة الاجتماعات الكبرى">
                      قاعة الاجتماعات الكبرى
                    </MenuItem>
                    <MenuItem value="قاعة التدريب">قاعة التدريب</MenuItem>
                    <MenuItem value="قاعة المؤتمرات">قاعة المؤتمرات</MenuItem>
                  </Select>
                )}
              />
            </Box>
          </Grid>

          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                تاريخ حجز القاعة
              </Typography>
              <Controller
                name="reservationDate"
                control={control}
                render={({ field }) => (
                  <CustomInput type="date" fullWidth {...field} />
                )}
              />
            </Box>
          </Grid>

          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                وقت حجز القاعة
              </Typography>
              <Controller
                name="reservationTime"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    type="time"
                    dir="ltr"
                    fullWidth
                    {...field}
                    sx={{ height: "56px" }}
                  />
                )}
              />
            </Box>
          </Grid>

          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                عدد الأشخاص
              </Typography>
              <Controller
                name="numberOfPeople"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    type="number"
                    fullWidth
                    placeholder="عدد الأشخاص"
                    {...field}
                  />
                )}
              />
            </Box>
          </Grid>

          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                سبب حجز القاعة
              </Typography>
              <Controller
                name="reservationReason"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    fullWidth
                    placeholder="هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة"
                    rows={4}
                    multiline
                    {...field}
                  />
                )}
              />
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          <Button type="submit" variant="contained" fullWidth>
            {isEdit ? "تعديل" : "إرسال"}
          </Button>
          <Button onClick={onClose} variant="outlined" fullWidth>
            إغلاق
          </Button>
        </Box>
      </form>
    </CustomModal>
  );
}
