import SettingsButton from "@/Components/SettingsButton";
import { Avatar, Box, Typography } from "@mui/material";
import { UseFieldArrayRemove, useFormContext } from "react-hook-form";
import SubTaskTitleInput from "./SubTaskTitleInput";
import StatusSelect from "./StatusSelect";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTaskService } from "@/services/tasks";
import useToaster from "@/utils/hooks/useSnackbar";

type Props = {
  subTask?: { title: string; status: string; id?: number } | any;
  remove: UseFieldArrayRemove;
  index: number;
  setIsEditingSub: any;
};

export default function Subtask({
  subTask,
  remove,
  index,
  setIsEditingSub,
}: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();
const { setValue, watch } = useFormContext();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (subTask?.id)
        return await deleteTaskService({
          id: subTask?.id,
        });
    },

    onSuccess: () => {
      if (subTask?.task_id) {
        setValue(
          "subtasks",
          watch("subtasks")?.filter(
            (sub: any) => !sub?.id || sub?.id !== subTask?.id,
          ),
        );
        queryClient.invalidateQueries({
          queryKey: ["show-task", subTask?.task_id],
        });
      }
      toast.success({
        title: "تم تحديث الطلب بنجاح",
        msg: "تم تحديث طلب صيانة.",
      });
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });
  

  const menuItems = [
    {
      label: "تعديل",
      icon: "/assets/images/icons/edit.svg",
      onClick: () => setIsEditingSub({ subTask, index }),
      isPending,
    },
    {
      label: "حذف",
      icon: "/assets/images/icons/delete.svg",
      color: "#B54708",
      onClick: () => (subTask?.id ? mutate() : remove(index)),
      isPending,
    },
  ];

  return (
    <Box sx={{ mb: 2 }}>
      {subTask?.title ? (
        <Box
          sx={{
            p: 2,
            borderRadius: 16,
            backgroundColor: "#F9FAFB",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography fontWeight={700}>{subTask?.title}</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: -4 }}>
              {subTask?.user?.avatar?.url && (
                <Avatar
                  src={subTask?.user?.avatar?.url}
                  style={{
                    width: 32,
                    height: 32,
                    marginLeft: -10,
                    border: "2px solid #E5E7EB",
                  }}
                />
              )}
              {subTask?.reviewer?.avatar?.url && (
                <Avatar
                  src={subTask?.user?.avatar?.url}
                  style={{
                    width: 32,
                    height: 32,
                    marginLeft: -10,
                    border: "2px solid #E5E7EB",
                  }}
                />
              )}

              {subTask?.assigned_to?.avatar?.url && (
                <Avatar
                  src={subTask?.user?.avatar?.url}
                  style={{
                    width: 32,
                    height: 32,
                    border: "2px solid #E5E7EB",
                  }}
                />
              )}
            </Box>

            <StatusSelect index={index} />

            {menuItems?.length > 0 && (
              <SettingsButton
                menuItems={menuItems}
                btnSx={{ rotate: "90deg" }}
              />
            )}
          </Box>
        </Box>
      ) : (
        <SubTaskTitleInput
          index={index}
          remove={remove}
          defaultValue={subTask?.title}
        />
      )}
    </Box>
  );
}
