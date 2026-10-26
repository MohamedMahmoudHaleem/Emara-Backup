import CustomInput from "@/Components/CustomInput";
import { getFunctionalDataService } from "@/services/FunctionalData";
import { Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
// import Documents from "./Documents";
// import Career from "./Career";

export default function FunctionalData() {
  const { data } = useQuery({
    queryKey: ["get-functional-data"],
    queryFn: async () => {
      const res = await getFunctionalDataService();
      return res?.data || {};
    },
  });

  // const jobs = [
  //   {
  //     id: 1,
  //     title: "مدير القسم الإداري",
  //     subtitle: "مدير قسم",
  //     from: "1/08/2021",
  //     to: "حتى الآن",
  //     status: "الوظيفة الحالية",
  //     color: "#085D3A",
  //     bg: "#DCFCE7",
  //   },
  //   {
  //     id: 2,
  //     title: "قائد فريق القسم الإداري",
  //     subtitle: "قائد فريق",
  //     from: "28/10/2015",
  //     to: "1/08/2021",
  //     status: "الوظيفة السابقة",
  //     color: "#1849A9",
  //     bg: "#DBEAFE",
  //   },
  //   {
  //     id: 3,
  //     title: "موظف بالقسم الإداري",
  //     subtitle: "موظف",
  //     from: "30/05/2011",
  //     to: "28/10/2015",
  //     status: "الوظيفة السابقة",
  //     color: "#1849A9",
  //     bg: "#DBEAFE",
  //   },
  // ];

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

      {/* <Career jobs={jobs} />

      <Documents />

      <Box>
        <Typography component="h4" fontWeight={700} fontSize={"20px"}>
          الدرجة الوظيفية للموظف
        </Typography>

        <Box
          sx={{
            bgcolor: "#F3F4F6",
            px: 2,
            py: 1.75,
            borderRadius: "16px",
            mt: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 5,
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography>الدرجة الحالية: السابعة</Typography>

            <Box sx={{ position: "relative", my: 1 }}>
              <LinearProgress
                variant="determinate"
                value={75}
                sx={{
                  height: 8,
                  borderRadius: "4px",
                  backgroundColor: "#E5E7EB",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "#1B8354",
                    borderRadius: "4px",
                  },
                }}
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mt: 0.5,
              }}
            >
              <img src={`/assets/images/icons/info-circle.svg`} alt="" />

              <Typography variant="body2" sx={{ color: "#1F2A37" }}>
                3 شهور متبقية للترقية للدرجة الأعلى
              </Typography>
            </Box>
          </Box>

          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <img
                width={20}
                src={`/assets/images/icons/calendar.svg`}
                alt=""
              />

              <Typography fontWeight={700}>1/01/2026</Typography>
            </Box>

            <Box
              sx={{
                bgcolor: "#FFFAEB",
                color: "#93370D",
                borderRadius: "9999px",
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: "#93370D",
                }}
              />
              <Typography fontWeight={500}>الترقية القادمة</Typography>
            </Box>
          </Box>
        </Box>
      </Box> */}
    </>
  );
}
