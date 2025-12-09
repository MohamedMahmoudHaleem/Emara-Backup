import { Grid, Skeleton } from "@mui/material";
import { lazy, Suspense } from "react";

const RequestsChart = lazy(() => import("./components/RequestsChart"));
const ApprovedRequestsChart = lazy(
  () => import("./components/ApprovedRequestsChart")
);

export default function RequestsOverview() {
  return (
    <>
      <Suspense
        fallback={<Skeleton variant="rounded" width={"100%"} height={350} />}
      >
        <Grid container spacing={3} sx={{ mt: 8, flexGrow: 1 }}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <RequestsChart title="الطلبات المُقدمة" />
          </Grid>
          <Grid size={{ xs: 12, lg: 8 }}>
            <ApprovedRequestsChart title="نسبة الطلبات المُعتمدة" />
          </Grid>
        </Grid>
      </Suspense>
    </>
  );
}
