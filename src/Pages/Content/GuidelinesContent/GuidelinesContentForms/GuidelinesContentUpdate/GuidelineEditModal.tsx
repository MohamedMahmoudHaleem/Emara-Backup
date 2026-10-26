import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { showGuidelinesContentService } from "@/services/content/guidelines";
import { IGuideline } from "../../guidelinesContent.type";
import GuidelineUpdateForm from "./GuidelineUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  guideline?: IGuideline;
  isView?: boolean;
  onEdit?: () => void;
};

export default function GuidelineEditModal({
  open,
  onClose,
  guideline,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      guideline?.id && showGuidelinesContentService({ id: guideline?.id }),
    queryKey: ["show-guidelines-content", guideline?.id],
    enabled: !!guideline?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} الدليل الإرشادي`}
      icon={
        <SvgColor width={20} src="/assets/images/icons/document.svg" color="#175CD3" />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <GuidelineUpdateForm
          guideline={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
