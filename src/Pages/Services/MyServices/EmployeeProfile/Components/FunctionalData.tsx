import CustomInput from "@/Components/CustomInput";
import { SvgColor } from "@/Components/SvgColor";
import { getFunctionalDataService } from "@/services/FunctionalData";
import {
  Box,
  Card,
  Grid,
  IconButton,
  LinearProgress,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import Documents from "./Documents";

export default function FunctionalData() {
  // جلب البيانات الشخصية
  const { data, isLoading, isError } = useQuery({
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
              البيانات الوظيفية
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              البيانات الشخصية الخاصة بالموظف
            </Typography>
          </Box>
        </Box>
        <Grid container spacing={3}>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="تاريخ التعيين"
              placeholder={data?.hiring_date?.string || "-"}
              value={data?.hiring_date?.string || "-"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="الدرجة الوظيفية"
              placeholder={data?.grade?.label || "-"}
              value={data?.grade?.label || "-"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="المؤهل"
              placeholder={data?.qualification || "-"}
              value={data?.qualification || "-"}
            />{" "}
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="القسم"
              placeholder="مركز جسر الملك فهد - إمارة المنطقة الشرقية"
              value={"xxx"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="رقم الموظف"
              placeholder={data?.employment_number || "-"}
              value={data?.employment_number || "-"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="الوظيفة"
              placeholder={data?.job_name || "-"}
              value={data?.job_name || "-"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="تاريخ آخر تعيين"
              placeholder={data?.last_appointment_date?.string || "-"}
              value={data?.last_appointment_date?.string || "-"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="المرتبة"
              placeholder={data?.rank?.label || "-"}
              value={data?.rank?.label || "-"}
            />
          </Grid>
          <Grid size={{ md: 12, lg: 6 }}>
            <CustomInput
              fullWidth
              label="رقم الوظيفة"
              placeholder={data?.job_number || "-"}
              value={data?.job_number || "-"}
            />
          </Grid>
        </Grid>
      </Box>
      {/* =============================================== */}

      <Box sx={{ my: 8 }}>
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
              style={{ marginTop: ".3rem", width: "20px" }}
              src={`/assets/images/icons/performance.svg`}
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
              المسار الوظيفي
            </Typography>
            <Typography sx={{ color: "#384250", fontSize: "14px", mb: 3 }}>
              المسار الوظيفي الخاص بالموظف
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            position: "relative",
            pl: { md: 4, xs: 2 },
            mt: 4,
            "&::before": {
              content: '""',
              position: "absolute",
              right: "-24px",
              top: "10px",
              bottom: 0,
              width: "2px",
              bgcolor: "#1B8354",
            },
          }}
        >
          {jobs.map((job) => (
            <Box
              key={job.id}
              sx={{
                bgcolor: "bg.secondary",
                borderRadius: "12px",
                p: 2.5,
                mb: 2.5,
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              {/* الخط الدائري في اليمين */}
              <Box
                sx={{
                  position: "absolute",
                  right: "-31px",
                  top: "2px",
                  width: "16px",
                  height: "16px",
                  bgcolor: "#1B8354",
                  borderRadius: "50%",
                }}
              />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingInlineEnd: "5rem",
                }}
              >
                <Box sx={{ display: "flex", gap: ".5rem" }}>
                  <Box
                    sx={{
                      mt: ".2rem",
                      bgcolor: "#fff",
                      width: "40px",
                      height: "40px",
                      borderRadius: "100px",
                      display: "flex",

                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <SvgColor
                      src="/assets/images/icons/nav/suit-case.svg"
                      color="#1B8354"
                      width={16}
                      height={16}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 600,
                        color: "#161616",
                        mb: 0.5,
                      }}
                    >
                      {job.title}
                    </Typography>

                    <Typography sx={{ fontSize: "14px", color: "#6B7280" }}>
                      {job.subtitle}
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      color: "#111",
                      display: "flex",
                      alignItems: "center",
                      gap: ".3rem",
                      mb: 1.5,
                    }}
                  >
                    <img
                      src="/assets/images/icons/calendar.svg"
                      style={{ width: 16, height: 16 }}
                    />
                    {job.from} - {job.to}
                  </Typography>

                  <Box
                    sx={{
                      bgcolor: job.bg,
                      color: job.color,
                      fontSize: "13px",
                      fontWeight: 500,
                      borderRadius: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: ".3rem",
                      px: 1.5,
                      py: 0.3,
                      mb: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        bgcolor: job.color,
                      }}
                    />
                    {job.status}
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* =============================================== */}
    <Documents />
    
      {/* =============================================== */}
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
        {/* ------------------------------------------------------------------ */}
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
