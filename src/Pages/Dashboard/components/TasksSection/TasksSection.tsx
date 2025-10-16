import { Grid } from "@mui/material";
import LeaveRequests from "./components/LeaveRequests";
import NextMissions from "./components/NextMissions";

export default function TasksSection() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <LeaveRequests />
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <NextMissions />
      </Grid>
    </Grid>
  );
}
 