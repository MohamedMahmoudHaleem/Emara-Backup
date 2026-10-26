import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { IFAQContent } from "../../faqContent.type";
import FAQUpdateForm from "./FAQUpdateForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  faqContent?: IFAQContent;
  isView?: boolean;
  onEdit?: () => void;
};

export default function FAQEditModal({
  open,
  onClose,
  faqContent,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`${isView ? "عرض" : "تعديل"} السؤال`}
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/info-circle.svg"
          color="#067647"
        />
      }
    >
      <FAQUpdateForm
        key={`${faqContent?.id}-${isView ? "view" : "edit"}`}
        faqContent={faqContent as IFAQContent}
        onClose={onClose}
        onSuccess={onSuccess}
        isView={isView}
        onEdit={onEdit}
      />
    </CustomModal>
  );
}
