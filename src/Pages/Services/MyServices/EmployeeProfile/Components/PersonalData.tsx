import { Button } from "@mui/material";
import CustomInput from "@/Components/CustomInput";
import {
  editMobileNumberService,
  getPersonalDataService,
} from "@/services/personalData";
import { Box, Grid, Typography, CircularProgress } from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { useState } from "react";

export default function PersonalData() {
  const queryClient = useQueryClient();

  // جلب البيانات الشخصية
  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-personal-data"],
    queryFn: async () => {
      const res = await getPersonalDataService();
      return res?.data || {};
    },
  });

  // تخزين رقم الجوال للتعديل فقط
  const [phone, setPhone] = useState("");

  // لما البيانات تتجلب نحط رقم الجوال الحالي
  if (data && !phone && data?.phone) {
    setPhone(data.phone);
  }

  // تحديث رقم الجوال فقط
  const editPhoneMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("phone", phone);
      return await editMobileNumberService({
        sendData: formData,
        id: String(data?.id),
      });
    },
    onSuccess: (res) => {
      if (res?.code === 200) {
        toast.success("تم تحديث رقم الجوال بنجاح");
        queryClient.invalidateQueries({ queryKey: ["get-personal-data"] });
      } else {
        toast.error(res?.message || "حدث خطأ ما");
      }
    },
    onError: () => {
      toast.error("حدث خطأ أثناء التحديث");
    },
  });

  if (isLoading)
    return (
      <Box sx={{ textAlign: "center", py: 5 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>جاري تحميل البيانات...</Typography>
      </Box>
    );

  if (isError)
    return (
      <Typography sx={{ color: "error.main", textAlign: "center", py: 5 }}>
        حدث خطأ أثناء تحميل البيانات
      </Typography>
    );

  return (
    <>
      <Box>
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

        <Grid container spacing={3}>
          {/* اسم الموظف */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label=" اسم الموظف"
              value={data?.name || ""}
            />
          </Grid>
          {/* تاريخ الميلاد */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="تاريخ الميلاد"
              value={data?.birthday?.string?.split(" ")[0] || ""}
            />
          </Grid>
          {/* الجنسية */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="الجنسية"
              value={data?.nationality?.label || ""}
            />
          </Grid>
          {/* مكان الإقامة */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="مكان الإقامة"
              value={data?.residence || ""}
            />
          </Grid>
          {/* رقم الهوية */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="رقم الهوية"
              value={data?.national_id || ""}
            />
          </Grid>
          {/* تاريخ إصدار الهوية */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="تاريخ إصدار الهوية"
              value={data?.national_id_issued_date?.string?.split(" ")[0] || ""}
            />
          </Grid>
          {/* رقم الجوال */}
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="رقم الجوال"
              value={phone}
              onChange={(e: any) => setPhone(e.target.value)}
            />
          </Grid>
        </Grid>
        <Box sx={{ mt: 4 }}>
          <Button
            variant="contained"
            onClick={() => editPhoneMutation.mutate()}
            disabled={editPhoneMutation.isPending}
            sx={{ px: "2rem" }}
          >
            {editPhoneMutation.isPending ? "جاري الحفظ..." : "حفظ التعديل"}
          </Button>
        </Box>
      </Box>
    </>
  );
}
