import { Grid } from "@mui/material";
import { useState } from "react";
import CustomCard from "../../Components/CustomCard";
import CreateTaskModal from "./CreateTaskModal";
import DndTasks from "./DndTasks/DndTasks";

export default function Tasks() {
  const [addTask, setAddTask] = useState(false);

  const openAddTask = () => setAddTask(true);
  const closeAddTask = () => setAddTask(false);

  return (
    <>
      <CreateTaskModal open={addTask} onClose={closeAddTask} />
      <Grid container spacing={3} sx={{ pb: 4 }}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Grid key={index} size={{ xs: 12, lg: 4 }}>
            <CustomCard
              title="مهمة قيد التنفيذ"
              count={5}
              icon="/assets/images/icons/airplane.svg"
            />
          </Grid>
        ))}
      </Grid>

      <DndTasks openAddTask={openAddTask} />
    </>
  );
}
