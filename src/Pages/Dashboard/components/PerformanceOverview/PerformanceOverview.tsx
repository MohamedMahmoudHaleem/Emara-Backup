import useHasPermission from "@/utils/hooks/useHasPermission";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, Skeleton, styled, Typography } from "@mui/material";
import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";

const TasksChart = lazy(() => import("./components/TasksChart"));
const NotesChart = lazy(() => import("./components/NotesChart"));

const IconBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.bg.secondary,
  borderRadius: 50,
  padding: "16px",
  gap: "6px",
  width:"32px",
  height:"32px",
}));

export default function PerformanceOverview() {
  const hasPermission = useHasPermission();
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
        <IconBox>
          <SvgColor
            src="/assets/images/icons/performance.svg"
            width="14px"
            color="#067647"
          />
        </IconBox>

        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            نظرة على الأداء
          </Typography>
          {hasPermission("tasks.view_any") && (
            <Button
              variant="outlined"
              component={Link}
              to="/services/my-services/tasks"
            >
              عرض الكل
            </Button>
          )}
        </Box>
      </Box>

      <Suspense
        fallback={<Skeleton variant="rounded" width={"100%"} height={350} />}
      >
        <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <NotesChart title="نسبة الملاحظات الأخيرة" />
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <TasksChart title="نسبة إنجاز المهام" />
          </Grid>
        </Grid>
      </Suspense>
    </>
  );
}
