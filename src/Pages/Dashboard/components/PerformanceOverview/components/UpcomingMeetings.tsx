import { SvgColor } from "@/Components/SvgColor";
import { Meeting } from "@/Pages/Services/OtherServices/CalendarMeetings/components/types/meeting";
import { Box, Stack, Typography } from "@mui/material";

export default function UpcomingMeetings({
  upcomingMeetings,
}: {
  upcomingMeetings: Meeting[];
}) {
  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <Typography fontWeight={600} mb={2} variant="h6">
        الاجتماعات القادمة
      </Typography>

      <Stack direction="column" gap={2}>
        {upcomingMeetings?.map((meeting) => (
          <Box
            sx={{
              backgroundColor: "#F9FAFB",
              borderRadius: "16px",
              px: 2,
              py: 1.5,
            }}
          >
            <Stack direction="row" gap={1}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  backgroundColor: "#FFFFFF",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                }}
              >
                <SvgColor
                  src="/assets/images/icons/calendar.svg"
                  width={16}
                  color="#067647"
                />
              </Box>

              <Box>
                <Typography fontWeight={700}>{meeting?.title}</Typography>
                <Typography variant="body2" fontWeight={500} mt={1}>
                  {meeting?.scheduled_at?.date} - {meeting?.scheduled_at?.time}
                </Typography>
              </Box>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
