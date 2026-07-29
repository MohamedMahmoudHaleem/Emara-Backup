import { Grid, Stack } from "@mui/material";
import CompletedRequestsChart from "./CompletedRequestsChart";
import FrequentlyRequestsChart from "./FrequentlyRequestsChart";
import RequestsLevelChart from "./RequestsLevelChart";

export default function TechnicalSupportCharts() {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <FrequentlyRequestsChart />
      </Grid>
      <Grid size={{ xs: 12, lg: 4 }}>
        <Stack direction="column" spacing={2.5}>
          <CompletedRequestsChart />
          <RequestsLevelChart />
        </Stack>
      </Grid>
    </Grid>
  );
}
