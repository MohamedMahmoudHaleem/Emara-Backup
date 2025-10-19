import { Card, CardContent, Divider, LinearProgress } from "@mui/material";
import Typography from "@mui/material/Typography";
import { type Task } from "./types/tasks.types";

type TaskItemProps = {
  task: Task;
};

const TaskItem = ({ task }: TaskItemProps) => {
  return (
    <Card
      sx={{
        "&:active": { cursor: "grabbing" },
        cursor: "grab",
        backgroundColor: "bg.secondary",
        borderRadius: "16px",
        mb: 2,
      }}
      elevation={0}
    >
      <CardContent>
        <Typography fontWeight={700} variant="caption">
          {task.title}
        </Typography>
        <Divider sx={{ my: 2 }} />

        <LinearProgress
          variant="determinate"
          value={50}
          sx={{ height: 8, borderRadius: "4px" }}
        />
      </CardContent>
    </Card>
  );
};

export default TaskItem;
