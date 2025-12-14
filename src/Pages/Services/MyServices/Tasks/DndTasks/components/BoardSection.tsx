import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { type ITask } from "../../types/tasks.type";
import { BOARD_SECTIONS } from "../constants";
import SortableTaskItem from "./SortableTaskItem";
import TaskItem from "./TaskItem/TaskItem";

type BoardSectionProps = {
  id: string;
  title: string;
  tasks: ITask[];
  openAddTask: (v?: string) => void;
};

const BoardSection = ({ id, title, tasks, openAddTask }: BoardSectionProps) => {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <Box sx={{ padding: 1 }}>
      <Box
        sx={{
          backgroundColor: "bg.secondary",
          borderRadius: "16px",
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box display="flex" alignItems="center">
          <Box
            sx={{
              backgroundColor: {
                todo: "#175CD3",
                in_progress: "#DBA102",
                done: "#067647",
              }[title],
              width: 14,
              height: 14,
              borderRadius: "50%",
              mr: 1,
            }}
          />
          <Typography>{BOARD_SECTIONS[title]}</Typography>
        </Box>

        <Box
          sx={{
            border: "1px solid",
            backgroundColor: {
              todo: "#EFF8FF",
              in_progress: "#FFFAEB",
              done: "#ECFDF3",
            }[title],
            borderColor: {
              todo: "#B2DDFF",
              in_progress: "#FEDF89",
              done: "#ABEFC6",
            }[title],
            width: 22,
            height: 20,
            display: "grid",
            placeItems: "center",
            borderRadius: "4px",
            fontSize: "10px",
          }}
        >
          <Typography
            color={
              {
                todo: "#1849A9",
                in_progress: "#93370D",
                done: "#085D3A",
              }[title]
            }
            fontWeight={600}
            variant="caption"
          >
            {tasks?.length}
          </Typography>
        </Box>
      </Box>
      <SortableContext
        id={id}
        items={tasks?.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef}>
          {tasks.map((task) => (
            <Box key={task.id} sx={{ mb: 2 }}>
              <SortableTaskItem id={task.id} status={id}>
                <TaskItem task={task} />
              </SortableTaskItem>
            </Box>
          ))}
        </div>
      </SortableContext>
      <Button
        fullWidth
        sx={{
          backgroundColor: "bg.secondary",
          color: "text.primary",
          fontWeight: 500,
          minHeight: "40px",
        }}
        onClick={() => openAddTask(title)}
      >
        + إضافة مهمة
      </Button>
    </Box>
  );
};

export default BoardSection;
