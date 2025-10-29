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
import { SvgColor } from "../../../../Components/SvgColor";
import useToaster from "../../../../utils/hooks/useSnackbar";

type FormValues = {
  employeeName: string;
  employeeNumber: string;
  requestNumber?: string;
  requestDate?: string;
  jobTitle: string;
  hiringDate: string;
  address: string;
  phoneNumber: string;
  maintenanceType: string;
  priority: string;
  description: string;
  attachments: File | null;
};
type MaintenanceData = {
  id?: string;
  employeeName?: string;
  requestNumber?: string;
  requestDate?: string;
  status?: string;
  employeeNumber?: string;
  jobTitle?: string;
  hiringDate?: string;
  address?: string;
  phoneNumber?: string;
  maintenanceType?: string;
  priority?: string;
  description?: string;
  attachments?: File | null;
};
type Props = {
  open: boolean;
  onClose: () => void;
  data?: MaintenanceData | null;
  isEdit?: boolean;
};
export default function MaintenanceRequestModel({
  open,
  onClose,
  data = null,
  isEdit = false,
}: Props) {
  const toast = useToaster();
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      employeeName: "",
      employeeNumber: "",
      jobTitle: "",
      hiringDate: "",
      address: "",
      phoneNumber: "",
      maintenanceType: "issue",
      priority: "",
      description: "",
      attachments: null,
    },
  });
  useEffect(() => {
    if (data && isEdit) {
      reset({
        employeeName: data.employeeName || "",
        employeeNumber: data.employeeNumber || "",
        jobTitle: data.jobTitle || "",
        hiringDate: data.hiringDate || "",
        address: data.address || "",
        phoneNumber: data.phoneNumber || "",
        maintenanceType: data.maintenanceType || "issue",
        priority: data.priority || "",
        description: data.description || "",
        attachments: data.attachments || null,
      });
    } else {
      reset({
        employeeName: "",
        employeeNumber: "",
        jobTitle: "",
        hiringDate: "",
        address: "",
        phoneNumber: "",
        maintenanceType: "issue",
        priority: "",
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
        msg: "تم تحديث طلب صيانة.",
      });
    } else {
      toast.success({
        title: "تم إرسال الطلب بنجاح",
        msg: "تم إنشاء طلب صيانة جديد.",
      });
    }
    onClose();
  };
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={isEdit ? "تعديل طلب صيانة" : "طلب صيانة جديد"}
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
                نوع الصيانة <span style={{ color: "red" }}>*</span>
              </Typography>
              <Controller
                name="maintenanceType"
                control={control}
                render={({ field }) => (
                  <Select
                    fullWidth
                    {...field}
                    displayEmpty
                    sx={{ height: "56px" }}
                  >
                    <MenuItem value="personal">الجهاز الشخصي</MenuItem>
                    <MenuItem value="public">الجهاز العام</MenuItem>
                  </Select>
                )}
              />
            </Box>
          </Grid>
          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                مستوى الأهمية <span style={{ color: "red" }}>*</span>
              </Typography>
              <Controller
                name="priority"
                control={control}
                render={({ field }) => (
                  <Select
                    fullWidth
                    {...field}
                    displayEmpty
                    sx={{ height: "56px" }}
                  >
                    <MenuItem value="ordinary">عادية</MenuItem>
                    <MenuItem value="urgent">عاجلة</MenuItem>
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
