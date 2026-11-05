import { SvgColor } from "@/Components/SvgColor";
import { Meeting } from "@/Pages/Services/OtherServices/CalendarMeetings/components/types/meeting";
import { formatLocalDate, formatLocalTime } from "@/utils/helpers/formatLocalDate";
import { Box, Stack, Typography } from "@mui/material";

export default function UpcomingMeetings({
  upcomingMeetings,
}: {
  upcomingMeetings: Meeting[];
}) {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
        minHeight: "235px",
      }}
    >
      <Typography fontWeight={600} mb={2} variant="h6">
        الاجتماعات القادمة
      </Typography>

      <Stack direction="column" gap={2}>
        {upcomingMeetings?.length > 0 ? (
          upcomingMeetings?.map((meeting) => (
            <Box
              key={meeting?.id}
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
                    {formatLocalDate(meeting?.scheduled_at)} -{" "}
                    {formatLocalTime(meeting?.scheduled_at)}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          ))
        ) : (
          <EmptyUpcomingMeetings />
        )}
      </Stack>
    </Box>
  );
}

const EmptyUpcomingMeetings = () => {
  return (
    <Stack direction="column" alignItems="center">
      <Box
        sx={{
          width: 56,
          height: 56,
          backgroundColor: "#F9FAFB",
          display: "grid",
          placeItems: "center",
          borderRadius: "50%",
          mb: 1,
        }}
      >
        <SvgColor
          src="/assets/images/icons/calendar.svg"
          width={28}
          color="#161616"
        />
      </Box>

      <Typography fontWeight={700} variant="h6" textAlign="center">
        لا توجد اجتماعات مجدولة حاليًا
      </Typography>

      <Typography color="#1F2A37" mt={0.5} textAlign="center">
        جدول اجتماعاتك فارغ في الوقت الحالي. عند إضافة أي اجتماع جديد، سيظهر
        تفصيليًا هنا
      </Typography>
    </Stack>
  );
};