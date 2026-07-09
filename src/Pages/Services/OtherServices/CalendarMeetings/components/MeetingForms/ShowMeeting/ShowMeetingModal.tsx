import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { showMeetingService } from "@/services/meetings";
import { useQuery } from "@tanstack/react-query";
import EditMeetingForm from "./EditMeetingForm";
import { Meeting } from "../../types/meeting";

type Props = {
  open: {
    open: boolean;
    meeting?: Meeting;
    isEditing?: boolean;
  };
  onClose: () => void;
};

export default function ShowMeetingModal({ open, onClose }: Props) {
  const meetingId = open?.meeting?.id;

  const { data, isLoading } = useQuery({
    queryFn: () => showMeetingService({ id: String(meetingId) }),
    queryKey: ["show-meeting", meetingId],
    enabled: Boolean(meetingId),
  });

  const meeting = data?.data as Meeting;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل الأجتماع" : "عرض الاجتماع"}
      icon={<img src="/assets/images/icons/file.svg" alt="file" />}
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
