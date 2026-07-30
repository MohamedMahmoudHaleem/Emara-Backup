import { Grid, Stack } from "@mui/material";
import CompletedRequestsChart from "./CompletedRequestsChart";
import FrequentlyRequestsChart from "./FrequentlyRequestsChart";
import RequestsTypeChart from "./RequestsTypeChart";

export default function SuggestionsCharts() {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12, lg: 9 }}>
        <FrequentlyRequestsChart />
      </Grid>
      <Grid size={{ xs: 12, lg: 3 }}>
        <Stack direction="column" spacing={2.5}>
          <CompletedRequestsChart />
          <RequestsTypeChart />
        </Stack>
      </Grid>
    </Grid>
  );
}
