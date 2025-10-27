import { Box, Button, Grid, Typography } from "@mui/material";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { ar } from "date-fns/locale";
import { SvgColor } from "../../../Components/SvgColor";
import { StatusType } from "../../../Components/StatusChip";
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
    title: "شهر رمضان المُبارك",
    date: " 14 أكتوبر، 2025",
    months: "ثلاثة أشهر مُتبقية",
    suitable: "مناسبة دينية",
    status: "approved",
    color: "#085D3A",
    bg: "#ECFDF3",
    border: "#ABEFC6",
  },
  {
    title: "يوم التأسيس",
    date: " 14 أكتوبر، 2025",
    months: "ثلاثة أشهر مُتبقية",
    suitable: "مناسبة دينية",
    status: "underReview",
    color: "#93370D",
    bg: "#FFFAEB",
    border: "#93370d72",
  },
  {
    title: "شهر رمضان المُبارك",
    date: " 25 أغسطس، 2025",
    months: "ثلاثة أشهر مُتبقية",
    suitable: "مناسبة دينية",
    status: "rejected",
    color: "#912018",
    bg: "#FEF3F2",
    border: "#91201872",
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
                  <DemoContainer components={["DateCalendar", "DateCalendar"]}>
                    <DemoItem>
                      <DateCalendar defaultValue={new Date("2022-04-17")} />
                    </DemoItem>
                  </DemoContainer>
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
                    2
                  </Typography>
                </Box>
                {/* <Box
                  sx={{ display: "flex", alignItems: "center", gap: ".5rem" }}
                >
                  <Box
                    sx={{
                      width: "32px",
                      height: "32px",
                      border: "solid 1px #D2D6DB",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                  </Box>
                  <Box
                    sx={{
                      transform: "rotate(180deg)",
                      width: "32px",
                      height: "32px",
                      border: "solid 1px #D2D6DB",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <SvgColor src="/assets/images/icons/arrow.svg" width={12} />
                  </Box>
                </Box> */}
              </Box>
              <Grid container spacing={2} sx={{ mt: "1rem" }}>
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
                        <Box sx={{ display: "flex", gap: "1rem",alignItems:"center" }}>
                          <Typography
                            sx={{
                              fontSize: "18px",
                              color: "#1F2A37",
                              fontWeight: "700",
                            }}
                          >
                            {leave.title}
                          </Typography>
                          <Box sx={{ display: "flex", gap: ".3rem",alignItems:"center" }}>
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
                        sx={{bgcolor:"#000"}}
                          variant="contained"
                          startIcon={
                            <SvgColor
                              width={20}
                              src="/assets/images/icons/send.svg"
                            />
                          }
                        >
                          إرسال تهنئة
                        </Button>
                        {/* <StatusChip status={leave.status} /> */}
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Box>
  )
}
