import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { showCircularsContentService } from "@/services/content/circulars";
import { ICircular } from "../../circularsContent.type";
import CircularUpdateForm from "./CircularUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  circular?: ICircular;
  isView?: boolean;
  onEdit?: () => void;
};

export default function CircularEditModal({
  open,
  onClose,
  circular,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      circular?.id && showCircularsContentService({ id: circular?.id }),
    queryKey: ["show-circulars-content", circular?.id],
    enabled: !!circular?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} التعميم`}
      icon={
        <SvgColor width={20} src="/assets/images/icons/mail.svg" color="#B54708" />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <CircularUpdateForm
          circular={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
