import CustomInput from "@/Components/CustomInput";
import { getFunctionalDataService } from "@/services/FunctionalData";
import { Box, Grid, LinearProgress, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import Documents from "./Documents";
import Career from "./Career";

export default function FunctionalData() {
  const { data } = useQuery({
    queryKey: ["get-functional-data"],
    queryFn: async () => {
      const res = await getFunctionalDataService();
      return res?.data || {};
    },
  });

  const jobs = [
    {
      id: 1,
      title: "مدير القسم الإداري",
      subtitle: "مدير قسم",
      from: "1/08/2021",
      to: "حتى الآن",
      status: "الوظيفة الحالية",
      color: "#085D3A",
      bg: "#DCFCE7",
    },
    {
      id: 2,
      title: "قائد فريق القسم الإداري",
      subtitle: "قائد فريق",
      from: "28/10/2015",
      to: "1/08/2021",
      status: "الوظيفة السابقة",
      color: "#1849A9",
      bg: "#DBEAFE",
    },
    {
      id: 3,
      title: "موظف بالقسم الإداري",
      subtitle: "موظف",
      from: "30/05/2011",
      to: "28/10/2015",
      status: "الوظيفة السابقة",
      color: "#1849A9",
      bg: "#DBEAFE",
    },
  ];

  return (
    <>
      <Typography component="h4" fontWeight={700} fontSize="20px" mb={2}>
        البيانات الوظيفية
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="رقم الوظيفة"
            value={data?.employment_details?.job_number || "-"}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="تاريخ اول تعيين بالجهة الحكومية"
            value={
              data?.employment_details?.government_hired_at?.string?.split(
                " ",
              )[0] || "-"
            }
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="المؤهل"
            value={data?.employment_details?.qualification?.label || "-"}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="القسم/ الإدارة"
            value={data?.employment_details?.organization_unit?.label || "-"}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="المنطقة"
            value={data?.employment_details?.district?.label || "-"}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="المدينة"
            value={data?.employment_details?.city?.label || "-"}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="الوظيفة"
            value={data?.employment_details?.job_title || "-"}
            disabled
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <CustomInput
            fullWidth
            label="فئة الموظف/ الدرجة/ المرتبة"
            value={data?.employment_details?.grade?.label || "-"}
            disabled
          />
        </Grid>
      </Grid>

      <Career jobs={jobs} />

      <Documents />

      <Box>
        <Box sx={{ mt: 8, mb: 0, display: "flex", gap: "1rem" }}>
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
              src={`/assets/images/icons/medal.svg`}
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
              الدرجة الوظيفية
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              الدرجة الوظيفية الخاصة بالموظف
            </Typography>
          </Box>
        </Box>

        <Box sx={{ bgcolor: "bg.secondary", p: "24px", borderRadius: "16px" }}>
          <Typography sx={{ color: "#161616", fontSize: "16px" }}>
            الدرجة الحالية: السابعة
          </Typography>
          <Box sx={{ position: "relative", my: 1 }}>
            <LinearProgress
              variant="determinate"
              value={75}
              sx={{
                height: 6,
                borderRadius: "8px",
                backgroundColor: "#E5E7EB",
                "& .MuiLinearProgress-bar": {
                  backgroundColor: "#1B8354",
                  borderRadius: "8px",
                },
              }}
            />
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: ".3rem" }}>
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/info-circle.svg`}
              alt=""
            />

            <Typography sx={{ color: "#1F2A37", fontSize: "14px", m: 0 }}>
              3 شهور متبقية للترقية للدرجة الأعلى
            </Typography>
          </Box>
          <Typography
            sx={{
              color: "#1F2A37",
              fontSize: "16px",
              m: 0,
              fontWeight: "700",
              mt: 3,
            }}
          >
            الترقية القادمة المتوقعة
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: ".3rem" }}>
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/calendar.svg`}
              alt=""
            />

            <Typography sx={{ color: "#1F2A37", fontSize: "16px", mt: 1 }}>
              1/01/2026
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}
