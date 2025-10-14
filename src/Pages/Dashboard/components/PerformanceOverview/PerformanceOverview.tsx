import { Typography } from "@mui/material";
import AttendingPieChart from "./components/AttendingPieChart";
export default function PerformanceOverview() {
  return (
    <>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3, mt: 8 }}>
        نظرة على الأداء
      </Typography>
      <AttendingPieChart title="نسبة الحضور" />
    </>
  );
}
