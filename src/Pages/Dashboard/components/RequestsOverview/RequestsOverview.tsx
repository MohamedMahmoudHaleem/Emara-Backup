import RequestsTypeChart from "@/Pages/Services/OtherServices/Notes/NotesCharts/RequestsTypeChart";
import { Grid, Skeleton, Stack } from "@mui/material";
import { lazy, Suspense } from "react";
import FrequentlyRequestsChart from "./components/FrequentlyRequestsChart";

const RequestsChart = lazy(() => import("./components/RequestsChart"));

export default function RequestsOverview() {
  return (
    <Suspense
      fallback={<Skeleton variant="rounded" width={"100%"} height={350} />}
    >
      <Grid container spacing={3} sx={{ mt: 8, flexGrow: 1 }}>
        <Grid size={{ xs: 12, lg: 3 }}>
          <Stack gap={2.5}>
            <RequestsTypeChart />
            <RequestsChart title="الطلبات المُقدمة" />
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, lg: 9 }}>
          <FrequentlyRequestsChart />
        </Grid>
      </Grid>
    </Suspense>
  );
}
