import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { Button } from "@mui/material";

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  resetFilters?: () => void;
};

export default function FilterModal({
  open,
  onClose,
  children,
  resetFilters,
}: Props) {
  return (
    <CustomModal
      icon={
        <SvgColor
          width={16}
          color="#067647"
          src="/assets/images/icons/pin.svg"
        />
      }
      title="فلتر"
      open={open}
      onClose={onClose}
    >
      {children}
      {resetFilters && (
        <Button
          startIcon={<img src="/assets/images/icons/close.svg" />}
          size="small"
          onClick={resetFilters}
          color="inherit"
        >
          مسح الفلتر
        </Button>
      )}
    </CustomModal>
  );
}
