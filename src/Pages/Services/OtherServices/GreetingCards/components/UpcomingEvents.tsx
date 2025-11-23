import { StatusType } from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import { Box, Button, Grid, Typography } from "@mui/material";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { ar } from "date-fns/locale";

interface Task {
  status: StatusType;
  title: string;
  date: string;
  months: string;
  color: string;
  bg: string;
  border: string;
  suitable: string;
}
const leaves: Task[] = [
  {
    title: "يوم التأسيس",
    date: "22 فبراير، 2026",
    months: "3 أشهر مُتبقية تقريباً",
    suitable: "مناسبة وطنية تاريخية",
    status: "under_review",
    color: "#93370D",
    bg: "#FFFAEB",
    border: "#93370d72",
  },
  {
    title: "يوم العلم",
    date: "11 مارس، 2026",
    months: "4 أشهر مُتبقية تقريباً",
    suitable: "مناسبة وطنية",
    status: "under_review",
    color: "#006C35",
    bg: "#E6FFEB",
    border: "#006C3572",
  },
  {
    title: "عيد الفطر",
    date: "31 مارس – 3 أبريل، 2026",
    months: "6–7 أشهر مُتبقية تقريباً",
    suitable: "مناسبة دينية",
    status: "under_review",
    color: "#D97706",
    bg: "#FFF8EB",
    border: "#D9770672",
  },
  {
    title: "يوم عرفة",
    date: "5 يونيو، 2026",
    months: "9 أشهر مُتبقية تقريباً",
    suitable: "مناسبة دينية",
    status: "under_review",
    color: "#1E40AF",
    bg: "#EFF6FF",
    border: "#1E40AF72",
  },
  {
    title: "عيد الأضحى",
    date: "6 – 8 يونيو، 2026",
    months: "9 أشهر مُتبقية تقريباً",
    suitable: "مناسبة دينية",
    status: "under_review",
    color: "#B91C1C",
    bg: "#FFEBEB",
    border: "#B91C1C72",
  },
  {
    title: "اليوم الوطني السعودي",
    date: "23 سبتمبر، 2026",
    months: "≈11 أشهر مُتبقية",
    suitable: "مناسبة وطنية",
    status: "under_review",
    color: "#0078D4",
    bg: "#E8F4FF",
    border: "#0078D472",
  },
];

export default function UpcomingEvents() {
  return (
    <Box sx={{ my: 5 }}>
      <Grid container spacing={2} sx={{ my: "2rem" }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Box sx={{ width: "100%" }}>
            <LocalizationProvider
              dateAdapter={AdapterDateFns}
              adapterLocale={ar}
            >
              <DateCalendar disabled={true} defaultValue={new Date()} />
            </LocalizationProvider>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 8 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                mt: "1.5rem",
              }}
            >
              <Typography
                component="h1"
                sx={{
                  fontSize: "16px",
                  color: "#161616",
                  fontWeight: "600",
                  p: "0",
                  m: "0",
                }}
              >
                المناسبات القادمة
              </Typography>
              <Typography
                component="h1"
                sx={{
                  fontSize: "16px",
                  color: "#1F2A37",
                  fontWeight: "500",
                  p: "0",
                  m: "0",
                  width: "32px",
                  height: "32px",
                  border: "solid #E5E7EB 1px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {leaves.length}
              </Typography>
            </Box>
          </Box>
          <Grid
            container
            spacing={2}
            sx={{ mt: "1rem" }}
            height={300}
            overflow="auto"
          >
            {leaves.map((leave, index) => (
              <Grid key={index} size={{ xs: 12, sm: 12, md: 12 }}>
                <Box
                  sx={{
                    bgcolor: "#F9FAFB",
                    p: "20px",
                    borderRadius: "16px",
                    width: "100%",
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
                        display: "flex",
                        gap: "1rem",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "18px",
                          color: "#1F2A37",
                          fontWeight: "700",
                        }}
                      >
                        {leave.title}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          gap: ".3rem",
                          alignItems: "center",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "12px",
                            color: "#1F2A37",
                            fontWeight: "400",
                            display: "flex",
                            alignItems: "center",
                            gap: ".2rem",
                            mt: ".4rem",
                            border: "solid 1px #E5E7EB",
                            borderRadius: "4px",
                            p: "2px 4px",
                          }}
                        >
                          <SvgColor
                            color="#000"
                            width={12}
                            src="/assets/images/icons/calendar.svg"
                          />
                          {leave.date}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "12px",
                            color: "#80519F",
                            fontWeight: "400",
                            display: "flex",
                            alignItems: "center",
                            gap: ".2rem",
                            mt: ".4rem",
                            border: "solid 1px #E5E7EB",
                            borderRadius: "4px",
                            p: "2px 4px",
                          }}
                        >
                          {leave.months}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "12px",
                            color: "#1849A9",
                            fontWeight: "400",
                            display: "flex",
                            alignItems: "center",
                            gap: ".2rem",
                            mt: ".4rem",
                            border: "solid 1px #E5E7EB",
                            borderRadius: "4px",
                            p: "2px 4px",
                          }}
                        >
                          {leave.suitable}
                        </Typography>
                      </Box>
                    </Box>
                    <Button
                      sx={{ bgcolor: "#000" }}
                      variant="contained"
                      startIcon={
                        <SvgColor
                          width={20}
                          src="/assets/images/icons/chat/send.svg"
                        />
                      }
                    >
                      إرسال تهنئة
                    </Button>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
