import { Grid } from "@mui/material";
import CustomTasks from "../../CusotmComponents/customTasks";
import LeaveRequests from "./components/LeaveRequests";
import NextTasks from "./components/NextTasks";

export default function TasksSection() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <CustomTasks>
          <LeaveRequests />
        </CustomTasks>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <CustomTasks>
          <NextTasks />
        </CustomTasks>
      </Grid>
    </Grid>
  );
}
