import styled from "@emotion/styled";
import { Box, Typography } from "@mui/material";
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
        <Typography variant="subtitle1" fontWeight={700}>
          نظرة على الأداء
        </Typography>
      </Box>
      <ChartsContainer>
        <AttendingPieChart title="نسبة الحضور" />
        <MissionsPercentageChart title="نسبة المهام" />
      </ChartsContainer>
    </>
  );
}
