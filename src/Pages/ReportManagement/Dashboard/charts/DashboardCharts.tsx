import { Grid, Stack } from "@mui/material";
import CompletedRequestsChart from "./CompletedRequestsChart";
import RequestsStatusChart from "./RequestsStatusChart";
import TopOfferingsChart from "./TopOfferingsChart";
import TopPagesChart from "./TopPagesChart";

export default function DashboardCharts() {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12, lg: 9 }}>
        <CompletedRequestsChart />
      </Grid>
      <Grid size={{ xs: 12, lg: 3 }}>
        <Stack direction="column" spacing={2.5}>
          <RequestsStatusChart status="open" />
          <RequestsStatusChart status="closed" />
        </Stack>
      </Grid>

      <Grid size={{ xs: 12, lg: 6 }}>
        <TopOfferingsChart />
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <TopPagesChart />
      </Grid>
    </Grid>
  );
}
