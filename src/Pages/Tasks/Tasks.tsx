import { Box, Button, Grid, Typography } from "@mui/material";
import { useState } from "react";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CreateTaskModal from "./CreateTaskModal";
import DndTasks from "./DndTasks/DndTasks";

export default function Tasks() {
  const [addTask, setAddTask] = useState(false);

  const openAddTask = () => setAddTask(true);
  const closeAddTask = () => setAddTask(false);

  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدماتي" },
          { name: "المهام" },
        ]}
      />
      <CreateTaskModal open={addTask} onClose={closeAddTask} />

      <Box
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "2.5rem",
          marginTop: "2.5rem",
        }}
      >
        <Box>
          <Typography mb={1} fontWeight={700} variant="h6">
            المهام
          </Typography>

          <Typography variant="body2">إنشاء ومتابعة المهام</Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<img src="/assets/images/icons/plus.svg" alt="" />}
          style={{ maxHeight: "40px" }}
          onClick={openAddTask}
        >
          إنشاء مهمة
        </Button>
      </Box>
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
