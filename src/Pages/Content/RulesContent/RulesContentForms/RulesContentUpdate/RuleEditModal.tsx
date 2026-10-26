import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { useQuery } from "@tanstack/react-query";
import { showRulesContentService } from "@/services/content/rules";
import { IRule } from "../../rulesContent.type";
import RuleUpdateForm from "./RuleUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  rule?: IRule;
  isView?: boolean;
  onEdit?: () => void;
};

export default function RuleEditModal({
  open,
  onClose,
  rule,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      rule?.id && showRulesContentService({ id: rule?.id }),
    queryKey: ["show-rules-content", rule?.id],
    enabled: !!rule?.id,
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} القاعدة`}
      icon={
        <SvgColor width={20} src="/assets/images/icons/numbered-list.svg" color="#161616" />
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <RuleUpdateForm
          rule={data}
          onClose={onClose}
          onSuccess={onSuccess}
          isView={isView}
          onEdit={onEdit}
        />
      )}
    </CustomModal>
  );
}
