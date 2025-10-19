import { Grid } from "@mui/material";
import CustomTasks from "../../CustomComponents/CustomTasks";
import LatestNews from "./components/LatestNews";
import RecentMails from "./components/RecentsMails";

export default function NotificationsSection() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1, mb: 4 }}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <CustomTasks>
          <LatestNews />
        </CustomTasks>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <CustomTasks>
          <RecentMails />
        </CustomTasks>
      </Grid>
    </Grid>
  );
}
