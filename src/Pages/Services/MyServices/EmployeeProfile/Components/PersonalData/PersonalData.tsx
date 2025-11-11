import CustomInput from "@/Components/CustomInput";
import {
  editMobileNumberService,
  getPersonalDataService,
} from "@/services/personalData";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, CircularProgress, Grid, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export default function PersonalData() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["get-personal-data"],
    queryFn: async () => {
      const res = await getPersonalDataService();
      return res?.data || {};
    },
  });

  const [phone, setPhone] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  if (data && !phone && data?.phone) {
    setPhone(data.phone);
  }

  const editPhoneMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("phone", phone);
      return await editMobileNumberService({
        sendData: formData,
      });
    },
    onSuccess: () => {
      toast.success({ msg: "تم تحديث رقم الجوال بنجاح" });
      queryClient.invalidateQueries({ queryKey: ["get-personal-data"] });
      setIsEditing(false);
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ أثناء التحديث" });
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
            label="اسم الموظف"
            value={data?.name || ""}
            disabled
          />
        </Grid>

        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="تاريخ الميلاد"
            value={data?.birthday?.string?.split(" ")[0] || ""}
            disabled
          />
        </Grid>

        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="الجنسية"
            value={data?.nationality?.label || ""}
            disabled
          />
        </Grid>

        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="مكان الإقامة"
            value={data?.address || ""}
            disabled
          />
        </Grid>

        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="رقم الهوية"
            value={data?.national_id || ""}
            disabled
          />
        </Grid>

        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="تاريخ إصدار الهوية"
            value={data?.national_id_issued_at?.string?.split(" ")[0] || ""}
            disabled
          />
        </Grid>

        <Grid size={{ md: 12, lg: 6 }}>
          <CustomInput
            fullWidth
            label="رقم الجوال"
            value={phone}
            onChange={(e: any) => setPhone(e.target.value)}
            disabled={!isEditing}
          />
        </Grid>
      </Grid>

      {isEditing && (
        <Box sx={{ mt: 4, display: "flex", gap: "1rem" }}>
          <Button
            variant="contained"
            onClick={() => editPhoneMutation.mutate()}
            disabled={editPhoneMutation.isPending}
            sx={{ px: "2rem" }}
          >
            {editPhoneMutation.isPending ? "جاري الحفظ..." : "حفظ التعديل"}
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setPhone(data?.phone || ""); 
              setIsEditing(false); 
            }}
            disabled={editPhoneMutation.isPending}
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
  );
}
