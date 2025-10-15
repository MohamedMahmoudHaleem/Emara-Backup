import styled from "@emotion/styled";
import { Box, Button, Typography } from "@mui/material";
import AttendingPieChart from "./components/AttendingPieChart";
import MissionsPercentageChart from "./components/MissionsPercentageChart";

const ChartsContainer = styled("div")(() => ({
  display: "flex",
  gap: "16px",
}));
const StyleIcon = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#F9FAFB",
  borderRadius: 50,
  padding: "16px",
  gap: "6px",
  width: "fit-content",
}));
const ButtonStyled = styled(Button)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 700,
  direction: "rtl" as const,
  gap: "8px",
  padding: "8px 16px",
  borderRadius: "8px",
  borderColor: "#E0E0E0",
  color: "#333",
  textTransform: "none" as const,
  "&:hover": {
    borderColor: "#BDBDBD",
    backgroundColor: "#F5F5F5",
  },
}));
export default function PerformanceOverview() {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "right",
          gap: "8px",
          mb: 3,
          mt: 8,
        }}
      >
        <StyleIcon>
          <img src="/assets/images/icons/preformance.svg" alt="performance" />
        </StyleIcon>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="subtitle1" fontWeight={700}>
            نظرة على الأداء
          </Typography>
          <ButtonStyled variant="outlined">عرض الكل</ButtonStyled>
        </Box>
      </Box>
      <ChartsContainer>
        <AttendingPieChart title="نسبة الحضور" />
        <MissionsPercentageChart title="نسبة المهام" />
      </ChartsContainer>
    </>
  );
}
