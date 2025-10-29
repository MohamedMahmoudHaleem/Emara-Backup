import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  LinearProgress,
} from "@mui/material";
import Typography from "@mui/material/Typography";
import { useCallback, useState } from "react";
import DeleteDialogue from "../../../../../Components/DeleteDialogue";
import SettingsButton from "../../../../../Components/SettingsButton";
import { type Task } from "./types/tasks.types";

type TaskItemProps = {
  task: Task;
};

const TaskItem = ({ task }: TaskItemProps) => {
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false);

  const openDelete = useCallback(() => setDeleteOpen(true), []);
  const closeDelete = useCallback(() => setDeleteOpen(false), []);

  return (
    <>
      <DeleteDialogue
        title="حذف المهمة"
        subtitle="هل أنت متأكد من حذف هذه المهمة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
        open={deleteOpen}
        onDelete={closeDelete}
        close={closeDelete}
      />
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
              <Typography mr={1} fontWeight={700} variant="caption">
                {task.title}
              </Typography>
            </Box>
            <SettingsButton
              menuItems={[
                {
                  label: "تعديل المهمة",
                  icon: "/assets/images/icons/edit.svg",
                },
                {
                  label: "حذف المهمة",
                  icon: "/assets/images/icons/delete.svg",
                  color: "#B54708",
                  onClick: openDelete,
                },
              ]}
            />
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <img
              src="/assets/images/icons/calendar.svg"
              style={{ width: "16px", height: "16px" }}
              alt=""
            />
            <Typography variant="caption" mr={1}>
              13 أكتوبر، 2025
            </Typography>
          </Box>

          <Typography color="text.secondary" variant="caption">
            المُتابع المباشر للمهمة:
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Avatar
              src={"/assets/images/Image.svg"}
              alt={"ياسر سعد الدوسري"}
              style={{
                width: 28,
                height: 28,
                marginLeft: 5,
                border: "2px solid #E5E7EB",
              }}
            >
              {"ياسر سعد الدوسري"?.charAt(0)?.toUpperCase()}
            </Avatar>

            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="overline" fontWeight={700} lineHeight="18px">
                ياسر سعد الدوسري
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
            <Typography variant="caption" color="primary.main">
              50%
            </Typography>
          </Box>

          <LinearProgress
            variant="determinate"
            value={50}
            sx={{ height: 8, borderRadius: "4px" }}
          />
        </CardContent>
      </Card>
    </>
  );
};

export default TaskItem;
