import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { Box, Grid, Typography } from "@mui/material";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { duration } from "./Meetings";
import { Meeting } from "./types/meeting";
import { formatLocalDate, formatLocalTime } from "@/utils/helpers/formatLocalDate";

interface AnnualCalendarProps {
  scheduled: Meeting[];
}
export default function AnnualCalendar({ scheduled }: AnnualCalendarProps) {
  return (
    <Box sx={{ my: 4 }}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
            <Typography
              component="h1"
              sx={{ fontSize: "18px", fontWeight: "600" }}
            >
              التقويم السنوي
            </Typography>
            <LocalizationProvider
              dateAdapter={AdapterDateFns}
              adapterLocale={ar}
            >
              <DateCalendar
                defaultValue={new Date("2022-04-17")}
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
        <Grid size={{ xs: 12, sm: 6, md: 8 }}>
          <Box
            sx={{
              backgroundColor: "#fff",
              borderRadius: "16px",
              p: 2,
              height: 1,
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
                الاجتماعات المجدولة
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
                {scheduled?.length ?? 0}
              </Typography>
            </Box>
            <Grid container spacing={2} sx={{ mt: "1rem" }}>
              {scheduled.map((meeting, index) => (
                <Grid key={index} size={12}>
                  <Box
                    sx={{
                      bgcolor: "#F3F4F6",
                      p: 2,
                      borderRadius: "16px",
                      width: "100%",
                    }}
                  >
                    <Box>
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 1.75,
                            width: 1,
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "18px",
                              color: "#1F2A37",
                              fontWeight: "700",
                            }}
                          >
                            {meeting?.title}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              gap: ".5rem",
                            }}
                          >
                            <StatusChip
                              status={
                                {
                                  todo: "urgent",
                                  upcoming: "upcoming",
                                  done: "completed",
                                }[
                                  meeting?.status?.value as string
                                ] as StatusType
                              }
                              text={meeting?.status?.label}
                            />

                            <StatusChip
                              removeDot
                              status={"urgent"}
                              text={meeting?.type?.label}
                            />
                          </Box>
                        </Box>

                        <Typography color="#1F2A37" mb={1}>
                          {meeting?.description}
                        </Typography>

                        <Box sx={{ display: "flex", gap: ".3rem" }}>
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
                              backgroundColor: "#F9FAFB",
                            }}
                          >
                            <SvgColor
                              color="#000"
                              width={12}
                              src="/assets/images/icons/calendar.svg"
                            />
                            {formatLocalDate(meeting?.scheduled_at)}
                          </Typography>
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
                              backgroundColor: "#F9FAFB",
                            }}
                          >
                            <SvgColor
                              color="#000"
                              width={12}
                              src="/assets/images/icons/timing.svg"
                            />
                            {formatLocalTime(meeting?.scheduled_at)}
                          </Typography>
                          {meeting?.reminder && (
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
                                backgroundColor: "#F9FAFB",
                              }}
                            >
                              <SvgColor
                                color="#000"
                                width={12}
                                src="/assets/images/icons/bell.svg"
                              />
                              {meeting?.reminder && duration[meeting?.reminder]}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </Box>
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
