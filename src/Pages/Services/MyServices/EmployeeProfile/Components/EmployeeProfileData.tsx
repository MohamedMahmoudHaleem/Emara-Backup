import { SvgColor } from "@/Components/SvgColor";
import { getProfileCardService } from "@/services/profileCard";
import { Box, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import React from "react";

const FeaturedIcon = ({ children }: { children: React.ReactNode }) => (
  <Box
    sx={{
      backgroundColor: "#fff",
      width: "32px",
      height: "32px",
      display: "grid",
      placeItems: "center",
      borderRadius: "50%",
    }}
  >
    {children}
  </Box>
);

export default function EmployeeProfileData() {
  const { data, isLoading } = useQuery({
    queryFn: async () => getProfileCardService(),
    queryKey: ["get-employment-details"],
  });

  const user = data?.data;
  if (isLoading) {
    return <Typography>جاري تحميل البيانات...</Typography>;
  }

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
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "start",
              gap: ".8rem",
            }}
          >
            <Box
              sx={{
                backgroundColor: "#fff",
                width: "40px",
                height: "40px",
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
              }}
            >
              <img src={`/assets/images/icons/phone.svg`} alt="" />
            </Box>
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
              src={user?.avatar?.url || "/assets/images/Image.svg"}
              alt="avatar"
            />
            <Box sx={{ ml: 1.5 }}>
              <Typography
                component="h3"
                sx={{ fontWeight: "700", fontSize: "18px", color: "#161616" }}
              >
                {user?.name || "غير محدد"}
              </Typography>
              <Typography sx={{ color: "#384250", fontSize: "14px" }}>
                {user?.job_title || "موظف"}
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
                <FeaturedIcon>
                  <img src={`/assets/images/icons/id.svg`} alt="" />
                </FeaturedIcon>
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: "700",
                      fontSize: "14px",
                      color: "#161616",
                    }}
                  >
                    رقم الملف
                  </Typography>
                  <Typography sx={{ color: "#384250" }}>
                    {" "}
                    {user?.file_number || "غير محدد"}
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
                <FeaturedIcon>
                  <SvgColor
                    src="/assets/images/icons/calendar.svg"
                    color="#1B8354"
                    width={16}
                    height={16}
                  />
                </FeaturedIcon>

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
                    {user?.hired_at?.string?.split(" ")[0] || "غير محدد"}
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
                <FeaturedIcon>
                  <img src={`/assets/images/icons/mail-2.svg`} alt="" />
                </FeaturedIcon>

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
                    {user?.email || "غير محدد"}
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
                <FeaturedIcon>
                  <img src={`/assets/images/icons/phone.svg`} alt="" />
                </FeaturedIcon>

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
                    {user?.phone || "غير محدد"}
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
