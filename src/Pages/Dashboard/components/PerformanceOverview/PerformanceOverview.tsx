import { Meeting } from "@/Pages/Services/OtherServices/CalendarMeetings/components/types/meeting";
import { Grid, Skeleton, Stack } from "@mui/material";
import { lazy, Suspense } from "react";
import UpcomingMeetings from "./components/UpcomingMeetings";

const TasksChart = lazy(() => import("./components/TasksChart"));
const MostAcceptedRequests = lazy(
  () => import("./components/MostAcceptedRequests"),
);

export default function PerformanceOverview({
  upcomingMeetings,
}: {
  upcomingMeetings: Meeting[];
}) {
  return (
    <Suspense
      fallback={<Skeleton variant="rounded" width={"100%"} height={350} />}
    >
      <Grid container spacing={2.5} sx={{ mt: 4, flexGrow: 1 }}>
        <Grid size={{ xs: 12, lg: 9 }}>
          <MostAcceptedRequests title="الطلبات الأكثر اعتمادًا" />
        </Grid>
        <Grid size={{ xs: 12, lg: 3 }}>
          <Stack gap={2.5}>
            <UpcomingMeetings upcomingMeetings={upcomingMeetings} />
            <TasksChart title="إنجاز المهام" />
          </Stack>
        </Grid>
      </Grid>
    </Suspense>
  );
}
