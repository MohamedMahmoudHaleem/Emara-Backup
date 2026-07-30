import { Box, Stack, Typography } from "@mui/material";
import { SvgColor } from "../../../../../Components/SvgColor/SvgColor";

export function getNextBusinessDate(minDays = 2): string {
  const date = new Date();

  // Start after the minimum number of days
  date.setDate(date.getDate() + minDays);

  // Skip weekends (Friday = 5, Saturday = 6)
  while (date.getDay() === 5 || date.getDay() === 6) {
    date.setDate(date.getDate() + 1);
  }

  const formattedDate = new Intl.DateTimeFormat("ar-SA", {
    day: "numeric",
    month: "long",
  }).format(date);

  const year = new Intl.DateTimeFormat("ar-SA", {
    year: "numeric",
  }).format(date);

  return `${formattedDate}، ${year}`;
}

export default function NextAvailableDate() {
  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <Typography fontWeight={600} variant="h6" mb={2}>
        الموعد القادم للقاء وكيل الإمارة
      </Typography>

      <Box
        sx={{
          borderRadius: "16px",
          backgroundColor: "#F5FAFF",
          px: 2,
          py: 1.5,
        }}
      >
        <Stack direction="row" gap={1}>
          <Box
            sx={{
              width: 32,
              height: 32,
              backgroundColor: "#1570EF",
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
            }}
          >
            <SvgColor
              src="/assets/images/icons/calendar.svg"
              width={16}
              color="#fff"
            />
          </Box>
          <Box>
            <Typography fontWeight={700}>{getNextBusinessDate()}</Typography>
            <Typography fontWeight={500} variant="body2" mt={1}>
              الموعد المتاح هذا الشهر للقاء وكيل الإمارة
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
