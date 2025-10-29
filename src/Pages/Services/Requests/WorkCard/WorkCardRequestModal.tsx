import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import CustomInput from "../../../../Components/CustomInput";
import CustomModal from "../../../../Components/CustomModal";
import FileInput from "../../../../Components/FileInput/FileInput";
import useToaster from "../../../../utils/hooks/useSnackbar";

type WorkCardData = {
  id?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  employeeName: string;
  jobTitle: string;
  employeeNumber: string;
  hiringDate: string;
  requestType: string;
  description: string;
  attachments?: File | null;
};

type Props = {
  open: boolean;
  onClose: () => void;
  data?: WorkCardData | null;
  isEdit?: boolean;
};

type FormValues = {
  employeeName: string;
  jobTitle: string;
  employeeNumber: string;
  hiringDate: string;
  requestType: string;
  description: string;
  attachments: File | null;
};

export default function WorkCardRequestModal({
  open,
  onClose,
  data = null,
  isEdit = false,
}: Props) {
  const toast = useToaster();
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      employeeName: "",
      jobTitle: "",
      employeeNumber: "",
      hiringDate: "",
      requestType: "issue",
      description: "",
      attachments: null,
    },
  });

  // Reset form when data changes
  useEffect(() => {
    if (data && isEdit) {
      reset({
        employeeName: data.employeeName || "",
        jobTitle: data.jobTitle || "",
        employeeNumber: data.employeeNumber || "",
        hiringDate: data.hiringDate || "",
        requestType: data.requestType || "issue",
        description: data.description || "",
        attachments: data.attachments || null,
      });
    } else {
      reset({
        employeeName: "",
        jobTitle: "",
        employeeNumber: "",
        hiringDate: "",
        requestType: "issue",
        description: "",
        attachments: null,
      });
    }
  }, [data, isEdit, reset]);

  const onSubmit = () => {
    // Here you'd send values to backend
    if (isEdit) {
      toast.success({
        title: "تم تحديث الطلب بنجاح",
        msg: "تم تحديث طلب بطاقة العمل.",
      });
    } else {
      toast.success({
        title: "تم إرسال الطلب بنجاح",
        msg: "تم إنشاء طلب بطاقة عمل جديد.",
      });
    }
    onClose();
  };

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      paperSx={{ maxWidth: "820px" }}
      title={isEdit ? "عرض طلب بطاقة عمل" : "طلب بطاقة عمل جديد"}
      icon={
        <img src="/assets/images/icons/file.svg" style={{ width: 20 }} alt="" />
      }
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
          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="employeeName"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  label="اسم الموظف"
                  placeholder="اسم الموظف"
                  {...field}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="employeeNumber"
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
              name="jobTitle"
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
              name="hiringDate"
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
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                نوع الطلب <span style={{ color: "red" }}>*</span>
              </Typography>
              <Controller
                name="requestType"
                control={control}
                render={({ field }) => (
                  <Select
                    fullWidth
                    {...field}
                    displayEmpty
                    sx={{ height: "56px" }}
                  >
                    <MenuItem value="issue">إصدار بطاقة عمل</MenuItem>
                    <MenuItem value="renew">تجديد بطاقة عمل</MenuItem>
                    <MenuItem value="replace">إستبدال بطاقة عمل</MenuItem>
                  </Select>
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
