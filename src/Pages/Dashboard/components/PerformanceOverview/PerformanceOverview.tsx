import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import AttendingPieChart from "./components/AttendingPieChart";
import MissionsPercentageChart from "./components/MissionsPercentageChart";

const ChartsContainer = styled("div")(() => ({
  display:"flex",
  gap:"16px"
}));
export default function PerformanceOverview() {
  return (
    <>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3, mt: 8 }}>
        نظرة على الأداء
      </Typography>
      <ChartsContainer>
        <AttendingPieChart title="نسبة الحضور" />
        <MissionsPercentageChart title="نسبة المهام" />
      </ChartsContainer>
    </>
  );
}
