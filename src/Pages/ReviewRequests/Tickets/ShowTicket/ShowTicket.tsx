import SectionTitle from "@/Components/SectionTitle";
import { Box, Stack, Typography } from "@mui/material";

export default function ShowTicket() {
  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الطلب" />

      <Box sx={{ p: 2, backgroundColor: "#fff", borderRadius: "16px" }}>
        <Stack direction="row" gap={1}>
          <Typography fontWeight={700} fontSize={20}>
            عرض الطلب
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}
