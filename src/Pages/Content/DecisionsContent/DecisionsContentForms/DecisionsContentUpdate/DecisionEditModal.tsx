import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { showDecisionsContentService } from "@/services/content/decisions";
import { IDecision } from "../../decisionsContent.type";
import DecisionUpdateForm from "./DecisionUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  decision?: IDecision;
  isView?: boolean;
  onEdit?: () => void;
};

export default function DecisionEditModal({
  open,
  onClose,
  decision,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      decision?.id && showDecisionsContentService({ id: decision?.id }),
    queryKey: ["show-decisions-content", decision?.id],
    enabled: !!decision?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} القرار`}
      icon={
        <SvgColor width={20} src="/assets/images/icons/check-circle.svg" color="#067647" />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <DecisionUpdateForm
          decision={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
