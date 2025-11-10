import Loader from "@/Components/Loader";
import { showTaskService } from "@/services/tasks";
import CustomModal from "@Components/CustomModal";
import { useQuery } from "@tanstack/react-query";
import ShowTask from "./ShowTask";

type Props = {
  open?: { id: number; isEditing?: boolean };
  onClose: () => void;
};

export default function TaskModal({ open, onClose }: Props) {
  const { data, isLoading } = useQuery({
    queryFn: async () => open?.id && showTaskService({ id: open?.id }),
    queryKey: ["show-task", open?.id],
    enabled: !!open?.id,
  });

  return (
    <CustomModal
      open={!!open}
      onClose={onClose}
      title="إنشاء مهمة"
      paperSx={{ maxWidth: "700px" }}
      icon={
        <img src="/assets/images/icons/list.svg" style={{ width: 20 }} alt="" />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <ShowTask onClose={onClose} task={data} editing={open?.isEditing} />
      )}
    </CustomModal>
  );
}
