import { Box, Button, Chip, Grid, Typography } from "@mui/material";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import CustomInput from "../../Components/CustomInput";
import CustomModal from "../../Components/CustomModal";
import FileInput from "../../Components/FileInput/FileInput";
import { SvgColor } from "../../Components/SvgColor";
import useToaster from "../../utils/hooks/useSnackbar";

type FormValues = {
  employeeName: string;
  employeeNumber: string;
  requestNumber?: string;
  requestDate?: string;
  jobTitle: string;
  hiringDate: string;
  address: string;
  phoneNumber: string;
  meetingSubject?: string;
  maintenanceType?: string;
  meetingDate?: string;
  meetingReason?: string;
  attachments: File | null;
};
type EmirateRepresentativeDate = {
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
  meetingSubject?: string;
  maintenanceType?: string;
  meetingDate?: string;
  meetingReason?: string;
  attachments?: File | null;
};
type Props = {
  open: boolean;
  onClose: () => void;
  data?: EmirateRepresentativeDate | null;
  isEdit?: boolean;
};
export default function EmirateRepresentativeMeetingRequestModel({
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
      meetingSubject: "",
      meetingDate: "",
      meetingReason: "",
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
        meetingSubject: data.meetingSubject || "",
        meetingDate: data.meetingDate || "",
        meetingReason: data.meetingReason || "",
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
        meetingSubject: "",
        meetingDate: "",
        meetingReason: "",
        attachments: null,
      });
    }
  }, [data, isEdit, reset]);
  const onSubmit = () => {
    // Here you'd send values to backend
    if (isEdit) {
      toast.success({
        title: "تم تحديث الطلب بنجاح",
        msg: "تم تحديث طلب المقابلة.",
      });
    } else {
      toast.success({
        title: "تم إرسال الطلب بنجاح",
        msg: "تم إنشاء طلب مقابلة جديد.",
      });
    }
    onClose();
  };
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={isEdit ? "تعديل طلب مقابلة" : "طلب مقابلة جديد"}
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
          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  label="الموقع"
                  placeholder="الموقع"
                  {...field}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field }) => (
                <CustomInput
                  fullWidth
                  label="رقم الجوال"
                  placeholder="رقم الجوال"
                  {...field}
                />
              )}
            />
          </Grid>
          <Grid size={12}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                موضوع المقابلة <span style={{ color: "red" }}>*</span>
              </Typography>
              <Controller
                name="meetingSubject"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    fullWidth
                    placeholder="موضوع المقابلة"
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
                حدد موعد المقابلة <span style={{ color: "red" }}>*</span>
              </Typography>
              <Controller
                name="meetingDate"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    type="time"
                    dir="ltr"
                    fullWidth
                    placeholder="موعد المقابلة"
                    {...field}
                    sx={{ height: "56px" }}
                  />
                )}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Box>
              <Typography variant="body2" sx={{ mb: 1 }}>
                وصف الطلب
                <span style={{ color: "red" }}> *</span>
              </Typography>
              <Controller
                name="meetingReason"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    fullWidth
                    placeholder="اكتب وصفًا مختصرًا للطلب"
                    rows={4}
                    multiline
                    {...field}
                  />
                )}
              />
            </Box>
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
