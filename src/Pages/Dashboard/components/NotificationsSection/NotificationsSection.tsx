import { Grid } from "@mui/material";
import LatestNews from "./components/LatestNews";
import RecentMails from "./components/RecentsMails";

export default function NotificationsSection() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1, mb: 4 }}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <LatestNews />
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <RecentMails />
      </Grid>
    </Grid>
  );
}
