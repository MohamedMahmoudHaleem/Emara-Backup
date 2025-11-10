import Loader from "@/Components/Loader";
import { getTasksService } from "@/services/tasks";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Button, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import DndTasks from "./DndTasks/DndTasks";
import CreateTaskModal from "./TasksForms/CreateTaskModal";

const taskCards = {
  todo: {
    icon: "/assets/images/icons/task/todo.svg",
    label: "مهمة لم تنفذ",
  },
  in_progress: {
    label: "مهمة قيد التنفيذ",
    icon: "/assets/images/icons/reload.svg",
  },
  done: {
    label: "مهمة مكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function Tasks() {
  const [addTask, setAddTask] = useState<{ status: string }>();

  const openAddTask = (v: string = "todo") => setAddTask({ status: v });
  const closeAddTask = () => setAddTask(undefined);

  const { data, isLoading } = useQuery({
    queryFn: async () => getTasksService(),
    queryKey: ["get-tasks"],
  });

  return (
    <>
      <CreateTaskModal open={addTask} onClose={closeAddTask} />

      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدماتي" },
          { name: "المهام" },
        ]}
      />

      <SectionTitle
        title="المهام"
        description="إنشاء ومتابعة المهام"
        button={
          <Button
            variant="contained"
            startIcon={<img src="/assets/images/icons/plus.svg" alt="" />}
            style={{ maxHeight: "40px" }}
            onClick={() => openAddTask()}
          >
            إنشاء مهمة
          </Button>
        }
        sx={{ my: 5 }}
      />

      <Grid container spacing={3} sx={{ pb: 4 }}>
        {Object.entries(taskCards).map(([key, { icon, label }]) => (
          <Grid key={key} size={{ xs: 12, lg: 4 }}>
            <CustomCard
              isLoading={isLoading}
              title={label}
              count={data?.counts[key]}
              icon={icon}
            />
          </Grid>
        ))}
      </Grid>

      {isLoading ? (
        <Loader />
      ) : (
        <DndTasks openAddTask={openAddTask} tasks={data?.tasks} />
      )}
    </>
  );
}
