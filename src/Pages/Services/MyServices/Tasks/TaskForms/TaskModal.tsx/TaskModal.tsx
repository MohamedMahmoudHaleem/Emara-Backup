import Loader from "@/Components/Loader";
import StatusChip from "@/Components/StatusChip";
import { showTaskService } from "@/services/tasks";
import CustomModal from "@Components/CustomModal";
import { StatusType } from "@Components/StatusChip";
import { useQuery } from "@tanstack/react-query";
import ShowTask from "./ShowTask";

type Props = {
  open?: { id: number; isEditing?: boolean };
  onClose: () => void;
};

export default function TaskModal({ open, onClose }: Props) {
  const { data, isFetching } = useQuery({
    queryFn: async () => open?.id && showTaskService({ id: open?.id }),
    queryKey: ["show-task", open?.id],
    enabled: !!open?.id,
  });

  return (
    <CustomModal
      open={!!open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل المهمة" : "عرض المهمة"}
      paperSx={{ maxWidth: "700px" }}
      icon={
        <img src="/assets/images/icons/list.svg" style={{ width: 20 }} alt="" />
      }
      underTitleContent={
        <StatusChip
          status={
            { todo: "urgent", in_progress: "underReview", done: "completed" }[
              data?.status?.value as string
            ] as StatusType
          }
          text={data?.status?.label}
        />
      }
    >
      {isFetching ? (
        <Loader />
      ) : (
        <ShowTask onClose={onClose} task={data} editing={open?.isEditing} />
      )}
    </CustomModal>
  );
}
