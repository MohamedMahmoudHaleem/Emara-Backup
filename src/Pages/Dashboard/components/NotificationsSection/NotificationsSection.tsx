import { Grid } from "@mui/material";
import TaskContainer from "../../CustomComponents/TaskContainer";
import LatestNews from "./components/LatestNews";
import RecentMails from "./components/RecentsMails";

export default function NotificationsSection() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1, mb: 4 }}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <TaskContainer
          title="أخر الاخبار"
          iconTitle="news"
          mainButtonText="عرض الكل"
        >
          <LatestNews />
        </TaskContainer>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <TaskContainer
          title="المراسلات الأخيرة"
          iconTitle="mail"
          mainButtonText="عرض الكل"
        >
          <RecentMails />
        </TaskContainer>
      </Grid>
    </Grid>
  );
}
