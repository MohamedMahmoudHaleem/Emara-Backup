import { Box } from "@mui/material";
import CustomModal from "../../../../../Components/CustomModal";

type Props = { open: boolean; onClose: () => void };

export default function LeaveDetailsModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="تفاصيل الإجازات"
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <Box></Box>
    </CustomModal>
  );
}
