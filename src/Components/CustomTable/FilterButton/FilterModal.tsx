import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function FilterModal({
  open,
  onClose,
  children,
}: Props) {
  return (
    <CustomModal
      icon={
        <SvgColor
          width={16}
          color="#067647"
          src="/assets/images/icons/table/filter.svg"
        />
      }
      title="فلتر"
      open={open}
      onClose={onClose}
      sx={{ width: "min(700px, 90dvw)" }}
    >
      {children}
    </CustomModal>
  );
}
