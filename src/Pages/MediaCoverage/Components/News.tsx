import { Box, Grid, Typography } from "@mui/material";
import { SvgColor } from "../../../Components/SvgColor/SvgColor";
import SettingsButton from "../../../Components/SettingsButton";
const workCardData = [
  {
    id: 1,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
    {
    id: 1,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
    {
    id: 1,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 600,
  },
  {
    id: 2,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 50,
  },
  {
    id: 3,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: 40,
  },
  {
    id: 4,
    title: "إطلاق مبادرة التحول الرقمي الشامل",
    dec: "هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة",
    count: "1.5M",
  },
];
export default function News() {
  return (
    <>
      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {workCardData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
            <Box
              sx={{
                bgcolor: "#F9FAFB",
                p: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 4,
                    backgroundColor: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "content-box",
                  }}
                >
                  {/* <img
                    alt={title || "card icon"}
                    style={{
                    width: 22,
                    height: 22,
                    objectFit: "contain",
                    }}
                    /> */}
                  <SvgColor
                    color="#067647"
                    width={22}
                    src="/assets/images/icons/news.svg"
                  />
                </Box>
                <SettingsButton menuItems={[{ label: "Edit" }]} />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: ".5rem",
                }}
              >
                <Typography
                  sx={{ color: "#1F2A37", fontSize: "18px", fontWeight: "700" }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{ color: "#1F2A37", fontSize: "16px", fontWeight: "400" }}
                >
                  {item.dec}
                </Typography>
              </Box>
              <Box>
                <Typography sx={{color: "#1F2A37", fontSize: "14px", fontWeight: "400"}}>10 أكتوبر، 2025</Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </>
  );
}
