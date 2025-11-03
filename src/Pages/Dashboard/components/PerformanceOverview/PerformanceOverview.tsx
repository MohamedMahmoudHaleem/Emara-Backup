import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, Skeleton, styled, Typography } from "@mui/material";
import { lazy, Suspense } from "react";

const AttendingPieChart = lazy(() => import("./components/AttendingPieChart"));
const TasksPercentageChart = lazy(
  () => import("./components/TasksPercentageChart")
);
const StyleIcon = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.bg.secondary,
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
      <Suspense
        fallback={<Skeleton variant="rounded" width={"100%"} height={350} />}
      >
        <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <TasksPercentageChart title="نسبة الملاحظات الأخيرة" />
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <AttendingPieChart title="نسبة إنجاز المهام" />
          </Grid>
        </Grid>
      </Suspense>
    </>
  );
}
