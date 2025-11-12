import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { Box, Grid, Typography } from "@mui/material";
import { DateCalendar, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { ar } from "date-fns/locale";

interface Option {
  value: string;
  label: string;
}

interface Meeting {
  id?: number;
  title: string;
  scheduled_date: string;
  scheduled_time: string;
  duration?: Option;
  type?: Option;
  reminder?: Option;
  status: Option & { value: "todo" | "upcoming" | "done" };
}

interface AnnualCalendarProps {
  scheduled: Meeting[];
}
export default function AnnualCalendar({ scheduled }: AnnualCalendarProps) {
  // console.log("scheduled", scheduled);

  return (
    <Box sx={{ my: 5 }}>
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
        التقويم السنوي
      </Typography>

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
                الاجتماعات القادمة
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
          </Box>
          <Grid container spacing={2} sx={{ mt: "1rem" }}>
            {scheduled.map((meeting, index) => (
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
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "18px",
                          color: "#1F2A37",
                          fontWeight: "700",
                        }}
                      >
                        {meeting?.title}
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
                          }}
                        >
                          <SvgColor
                            color="#000"
                            width={12}
                            src="/assets/images/icons/calendar.svg"
                          />
                          {meeting?.scheduled_date}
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
                          }}
                        >
                          <SvgColor
                            color="#000"
                            width={12}
                            src="/assets/images/icons/timing.svg"
                          />
                          {meeting?.scheduled_time}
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
                          }}
                        >
                          <SvgColor
                            color="#000"
                            width={12}
                            src="/assets/images/icons/bell.svg"
                          />
                          {meeting?.duration?.label}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        gap: ".5rem",
                      }}
                    >
                      <StatusChip
                        status={"urgent"}
                        text={meeting?.type?.label}
                      />
                      <StatusChip
                        status={
                          {
                            todo: "urgent",
                            upcoming: "underReview",
                            done: "completed",
                          }[meeting?.status?.value as string] as StatusType
                        }
                        text={meeting?.status?.label}
                      />
                    </Box>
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
