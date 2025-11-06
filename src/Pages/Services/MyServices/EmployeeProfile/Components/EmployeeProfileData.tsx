import { SvgColor } from "@/Components/SvgColor";
import { Box, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function EmployeeProfileData() {
  //    const { data, isLoading } = useQuery({
  //   queryFn: async () =>
  //     getEmploymentDetailsService(),
  //   queryKey: ["get-employment-details"],
  // });
  // console.log("data.....",data);
  return (
    <>
      <Box
        sx={{
          bgcolor: "bg.secondary",
          borderRadius: "16px",
          p: "24px",
          mt: "3rem",
        }}
      >
        <Box
          sx={{
            justifyContent: "space-between",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "start",
              gap: ".8rem",
            }}
          >
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/phone.svg`}
              alt=""
            />
            <Box>
              <Typography
                component="h1"
                sx={{
                  fontSize: "18px",
                  color: "#161616",
                  fontWeight: "700",
                  p: "0",
                  m: "0",
                }}
              >
                الملف التعريفي للموظف
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#384250",
                  mt: ".2rem",
                }}
              >
                البيانات الشخصية و الوظيفية كاملة
              </Typography>
            </Box>
          </Box>
          <Link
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
            to="/"
          >
            <img
              style={{ marginTop: ".3rem" }}
              src={`/assets/images/icons/pen.svg`}
              alt=""
              width={16}
            />{" "}
            تحديث البيانات
          </Link>
        </Box>
        {/* ----------------------------------- */}
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: ".5rem",
              my: "1.4rem",
            }}
          >
            <img
              style={{ width: "64px", height: "64px", borderRadius: "100px" }}
              src={`/assets/images/Image.svg`}
              alt=""
            />
            <Box>
              <Typography
                component="h3"
                sx={{ fontWeight: "700", fontSize: "18px", color: "#161616" }}
              >
                خالد الشمري
              </Typography>
              <Typography sx={{ color: "#384250", fontSize: "14px" }}>
                موظف
              </Typography>
            </Box>
          </Box>
          <Grid container spacing={2}>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <img
                  style={{ marginTop: ".3rem" }}
                  src={`/assets/images/icons/id.svg`}
                  alt=""
                />
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    الرقم الوظيفي
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    EPD-2011-1245
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <SvgColor
                  src="/assets/images/icons/calendar.svg"
                  color="#1B8354"
                  width={16}
                  height={16}
                  style={{ marginTop: ".3rem" }}
                />
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    تاريخ الإلتحاق
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    15 يناير، 2011
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <img
                  style={{ marginTop: ".3rem" }}
                  src={`/assets/images/icons/mail-2.svg`}
                  alt=""
                />
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    البريد الإلكتروني
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    Kh.Alshamari@gmail.com
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ md: 2, lg: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "start",
                  gap: ".5rem",
                  pt: ".5rem",
                }}
              >
                <Box sx={{}}>
                  <img
                    style={{ marginTop: ".3rem" }}
                    src={`/assets/images/icons/phone.svg`}
                    alt=""
                  />
                </Box>
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    رقم الجوال
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    +966-555-123-456
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
}
