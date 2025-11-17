import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { showNoteService } from "@/services/notes";
import { useQuery } from "@tanstack/react-query";
import { TNoteRequest } from "../../note.type";
import EditNotesForm from "./EditNotesForm";

type Props = {
  open: {
    open: boolean;
    request?: TNoteRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
};
export default function EditNotesModal({ open, onClose }: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id && showNoteService({ id: open?.request?.id }),
    queryKey: ["show-notes", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;
  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title="تعديل طلب الضيافة"
      icon={<SvgColor src="/assets/images/icons/file.svg" />}
      titleAside={request?.title}
    >
      {isLoading ? (
        <Loader />
      ) : (
        <EditNotesForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
        />
      )}
    </CustomModal>
  );
}
