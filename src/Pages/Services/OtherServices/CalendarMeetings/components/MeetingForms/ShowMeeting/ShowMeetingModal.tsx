import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { showMeetingService } from "@/services/meetings";
import { useQuery } from "@tanstack/react-query";
import EditMeetingForm from "./EditMeetingForm";

type Props = {
  open: {
    open: boolean;
    meeting?: any;
    isEditing?: boolean;
  };
  onClose: () => void;
};
export default function ShowMeetingModal({ open, onClose }: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.meeting?.id && showMeetingService({ id: open?.meeting?.id }),
    queryKey: ["show-meeting", open?.meeting?.id],
    enabled: !!open?.meeting?.id,
  });
  const meeting = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={"تعديل الاجتماع"}
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      {isLoading ? (
        <Loader />
      ) : (
        <EditMeetingForm
          meetingData={meeting}
          editing={open?.isEditing}
          onClose={onClose}
        />
      )}
    </CustomModal>
  );
}
