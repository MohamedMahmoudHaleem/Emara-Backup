import { Grid } from "@mui/material";
import TaskContainer from "../../CustomComponents/TaskContainer";
import LeaveRequests from "./components/LeaveRequests";
import NextTasks from "./components/NextTasks";

export default function TasksSection() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <TaskContainer
          title="طلبات الاجازة"
          iconTitle="calendar"
          mainButtonText="عرض الكل"
          secondaryButtonText="طلب إجازة جديدة"
        >
          <LeaveRequests />
        </TaskContainer>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <TaskContainer
          title="المهام القادمة"
          iconTitle="tasks"
          mainButtonText="عرض الكل"
          secondaryButtonText="إنشاء مهمة"
        >
          <NextTasks />
        </TaskContainer>
      </Grid>
    </Grid>
  );
}
