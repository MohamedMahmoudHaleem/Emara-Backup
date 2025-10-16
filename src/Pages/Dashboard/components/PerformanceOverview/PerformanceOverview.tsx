import styled from "@emotion/styled";
import { Box, Button, Grid, Typography } from "@mui/material";
import { SvgColor } from "../../../../Components/SvgColor/SvgColor";
import AttendingPieChart from "./components/AttendingPieChart";
import MissionsPercentageChart from "./components/MissionsPercentageChart";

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
          <SvgColor
            src="/assets/images/icons/performance.svg"
            width="18px"
            color="#067647"
          />
          {/* <img src="/assets/images/icons/preformance.svg" alt="performance" /> */}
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
          <Button variant="outlined">عرض الكل</Button>
        </Box>
      </Box>
      <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <AttendingPieChart title="نسبة الحضور" />
        </Grid>
        <Grid size={{ xs: 12, lg: 8 }}>
          <MissionsPercentageChart title="نسبة المهام" />
        </Grid>
      </Grid>
    </>
  );
}
