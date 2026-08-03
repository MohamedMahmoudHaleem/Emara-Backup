import StatusChip, { StatusType } from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import { Box, Grid, Typography } from "@mui/material";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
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
    title: "اليوم الوطني السعودي",
    date: "23 سبتمبر، 2026",
    months: "≈11 أشهر مُتبقية",
    suitable: "مناسبة وطنية",
    status: "under_review",
    color: "#0078D4",
    bg: "#E8F4FF",
    border: "#0078D472",
  },
  {
    title: "يوم التأسيس",
    date: "22 فبراير، 2027",
    months: "3 أشهر مُتبقية تقريباً",
    suitable: "مناسبة وطنية",
    status: "under_review",
    color: "#93370D",
    bg: "#FFFAEB",
    border: "#93370d72",
  },
  {
    title: "يوم العلم",
    date: "11 مارس، 2027",
    months: "4 أشهر مُتبقية تقريباً",
    suitable: "مناسبة وطنية",
    status: "under_review",
    color: "#006C35",
    bg: "#E6FFEB",
    border: "#006C3572",
  },
  {
    title: "عيد الفطر",
    date: "31 مارس – 3 أبريل، 2027",
    months: "6–7 أشهر مُتبقية تقريباً",
    suitable: "مناسبة دينية",
    status: "under_review",
    color: "#D97706",
    bg: "#FFF8EB",
    border: "#D9770672",
  },
  {
    title: "يوم عرفة",
    date: "5 يونيو، 2027",
    months: "9 أشهر مُتبقية تقريباً",
    suitable: "مناسبة دينية",
    status: "under_review",
    color: "#1E40AF",
    bg: "#EFF6FF",
    border: "#1E40AF72",
  },
  {
    title: "عيد الأضحى",
    date: "6 – 8 يونيو، 2027",
    months: "9 أشهر مُتبقية تقريباً",
    suitable: "مناسبة دينية",
    status: "under_review",
    color: "#B91C1C",
    bg: "#FFEBEB",
    border: "#B91C1C72",
  },
];

export default function UpcomingEvents() {
  return (
    <Box sx={{ my: 5 }}>
      <Grid container spacing={2.5} sx={{ my: "2rem" }}>
        <Grid size={{ xs: 12, sm: 6, md: 5 }}>
          <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
            <LocalizationProvider
              dateAdapter={AdapterDateFns}
              adapterLocale={ar}
            >
              <DateCalendar
                disabled={true}
                defaultValue={new Date()}
                sx={{ width: 1 }}
                dayOfWeekFormatter={(date) =>
                  format(date, "EEE", { locale: ar })
                }
                slots={{
                  leftArrowIcon: (props) => (
                    <Box
                      {...props}
                      sx={{
                        ...props?.sx,
                        maxWidth: "17.5px",
                        rotate: "180deg",
                      }}
                      component={SvgColor}
                      color="#161616"
                      src="/assets/images/icons/arrow-right.svg"
                      alt=""
                    />
                  ),
                  rightArrowIcon: (props) => (
                    <Box
                      {...props}
                      sx={{ ...props?.sx, maxWidth: "17.5px" }}
                      component={SvgColor}
                      src="/assets/images/icons/arrow-right.svg"
                      alt=""
                      color="#161616"
                    />
                  ),
                  switchViewIcon: (props) => (
                    <Box
                      {...props}
                      sx={{ ...props?.sx, maxWidth: "9px" }}
                      component={SvgColor}
                      src="/assets/images/icons/arrow-down.svg"
                      alt=""
                      color="#161616"
                    />
                  ),
                }}
              />
            </LocalizationProvider>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 7 }}>
          <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Typography
                  component="h1"
                  sx={{
                    fontSize: "16px",
                    color: "#161616",
                    fontWeight: "600",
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
            <Grid container spacing={2} height="290px" overflow="auto">
              {leaves.map((leave, index) => (
                <Grid key={index} size={{ xs: 12, sm: 12, md: 12 }}>
                  <Box
                    sx={{
                      bgcolor: "#F3F4F6",
                      p: 2,
                      borderRadius: "16px",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1.5,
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

                      <StatusChip status="normal" text={leave.suitable} />
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        gap: 0.5,
                        alignItems: "center",
                        mb: 1,
                      }}
                    >
                      <SvgColor
                        color="#000"
                        width={20}
                        src="/assets/images/icons/calendar.svg"
                      />
                      <Typography color="#1F2A37" variant="body2">
                        تاريخ المناسبة:{" "}
                      </Typography>
                      <Typography
                        color="#1F2A37"
                        variant="body2"
                        fontWeight={700}
                      >
                        {leave.date}
                      </Typography>
                    </Box>

                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#80519F",
                        fontWeight: "500",
                        display: "flex",
                        alignItems: "center",
                        gap: ".2rem",
                        border: "solid 1px #FEDF89",
                        backgroundColor: "#FFFAEB",
                        borderRadius: "4px",
                        p: "2px 4px",
                        width: "fit-content",
                      }}
                    >
                      <img src="/assets/images/icons/sand-watch.svg" alt="" />
                      {leave.months}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
