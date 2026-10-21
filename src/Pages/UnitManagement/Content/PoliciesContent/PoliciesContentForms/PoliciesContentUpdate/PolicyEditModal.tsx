import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { showPoliciesContentService } from "@/services/content/policies";
import { IPolicy } from "../../policiesContent.type";
import PolicyUpdateForm from "./PolicyUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  policy?: IPolicy;
  isView?: boolean;
  onEdit?: () => void;
};

export default function PolicyEditModal({
  open,
  onClose,
  policy,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      policy?.id && showPoliciesContentService({ id: policy?.id }),
    queryKey: ["show-policies-content", policy?.id],
    enabled: !!policy?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} السياسة`}
      icon={
        <SvgColor width={20} src="/assets/images/icons/file-settings.svg" color="#5925DC" />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <PolicyUpdateForm
          policy={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
