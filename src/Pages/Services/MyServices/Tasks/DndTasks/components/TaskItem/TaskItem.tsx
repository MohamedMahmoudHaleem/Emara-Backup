import { deleteTaskService } from "@/services/tasks";
import useToaster from "@/utils/hooks/useSnackbar";

import DeleteDialogue from "@/Components/DeleteDialogue";
import SettingsButton from "@/Components/SettingsButton";
import { Avatar, Box, Card, CardContent, Divider } from "@mui/material";
import Typography from "@mui/material/Typography";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import TaskModal from "../../../TaskForms/TaskModal.tsx/TaskModal";
import TaskStatusModal from "../../../TaskForms/TaskStatusModal";
import { type ITask } from "../../../types/tasks.type";
import StatusLinearProgress from "./StatusLinearProgress";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type TaskItemProps = {
  task: ITask;
};

const TaskItem = ({ task }: TaskItemProps) => {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [deleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [taskModalOpen, setTaskModalOpen] = useState<{
    id: number;
    isEditing?: boolean;
  }>();
  const [taskStatusOpen, setTaskStatusOpen] = useState<{
    id: number;
    status: string;
    task_id?: number;
  }>();

  const openTask = useCallback(
    (editing?: boolean) => {
      setTaskModalOpen({ id: task.id, isEditing: editing });
    },
    [task.id],
  );

  const closeTask = useCallback(() => setTaskModalOpen(undefined), []);

  const openTaskStatus = useCallback(() => {
    setTaskStatusOpen({ id: task.id, status: task?.status?.value });
  }, [task.id, task.status]);
  const closeTaskStatus = useCallback(() => setTaskStatusOpen(undefined), []);

  const openDelete = useCallback(() => setDeleteOpen(true), []);
  const closeDelete = useCallback(() => setDeleteOpen(false), []);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      return await deleteTaskService({
        id: task.id,
      });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف المهمة الخاصة بك.",
      });

      closeDelete();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const menuItems = [
    ...(task?.actions?.is_editable
      ? [
          {
            label: "تغيير الحالة",
            icon: "/assets/images/icons/task/change.svg",
            onClick: () => openTaskStatus(),
          },
          {
            label: "تعديل المهمة",
            icon: "/assets/images/icons/edit.svg",
            onClick: () => openTask(true),
          },
        ]
      : []),
    ...(task?.actions?.is_deletable
      ? [
          {
            label: "حذف المهمة",
            icon: "/assets/images/icons/delete.svg",
            color: "#B54708",
            onClick: openDelete,
          },
        ]
      : []),
  ];

  return (
    <>
      <DeleteDialogue
        title="حذف المهمة"
        subtitle="هل أنت متأكد من حذف هذه المهمة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
        open={deleteOpen}
        onDelete={mutate}
        close={closeDelete}
        loading={isPending}
      />

      <TaskModal open={taskModalOpen} onClose={closeTask} />
      {taskStatusOpen && (
        <TaskStatusModal open={taskStatusOpen} onClose={closeTaskStatus} />
      )}

      <Card
        sx={{
          "&:active": { cursor: "grabbing" },
          cursor: "grab",
          backgroundColor: "bg.secondary",
          borderRadius: "16px",
          mb: 2,
        }}
        elevation={0}
        onClick={() => task?.actions?.is_viewable && openTask()}
      >
        <CardContent sx={{ p: 2 }}>
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
          >
            <Box display="flex" alignItems="center">
              <img
                src="/assets/images/icons/task/drag-drop.svg"
                style={{ width: "16px", height: "16px" }}
                alt=""
              />
              <Typography ml={1} fontWeight={700} variant="caption">
                {task?.title}
              </Typography>
            </Box>
            {menuItems?.length > 0 && <SettingsButton menuItems={menuItems} />}
          </Box>
          {formatLocalDate(task?.deadline) && (
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <img
                src="/assets/images/icons/calendar.svg"
                style={{ width: "16px", height: "16px" }}
                alt=""
              />
              <Typography variant="caption" ml={1}>
                {formatLocalDate(task?.deadline)}
              </Typography>
            </Box>
          )}

          <Typography color="text.secondary" variant="caption">
            المُتابع المباشر للمهمة:
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Avatar
              src={task?.reviewer?.avatar?.url}
              alt={task?.reviewer?.name}
              style={{
                width: 28,
                height: 28,
                marginLeft: 5,
                border: "2px solid #E5E7EB",
              }}
            >
              {task?.reviewer?.name?.charAt(0)?.toUpperCase()}
            </Avatar>

            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="overline" fontWeight={700} lineHeight="18px">
                {task?.reviewer?.name}
              </Typography>

              <Typography
                variant="overline"
                color="text.secondary"
                lineHeight="18px"
              >
                المدير المباشر
              </Typography>
            </Box>
          </Box>
          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography color="text.secondary" variant="caption">
              إنجاز المهمة
            </Typography>
            <Typography
              variant="caption"
              color={
                {
                  todo: "#9DA4AE",
                  in_progress: "#1570EF",
                  under_review: "#DBA102",
                  done: "#079455",
                }[task?.status?.value]
              }
            >
              {Math.round(task?.completion_percentage)}%
            </Typography>
          </Box>

          <StatusLinearProgress
            variant="determinate"
            value={task?.completion_percentage}
            status={task?.status?.value}
          />
        </CardContent>
      </Card>
    </>
  );
};

export default TaskItem;
