import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { showWorkCardRequestService } from "@/services/workCard/workCard";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { TWorkCardRequest } from "../../workCard.type";
import EditWorkCardForm from "./EditWorkCardForm";
import StatusChip from "@/Components/StatusChip";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = {
  open: {
    open: boolean;
    request?: TWorkCardRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function EditWorkCardRequestModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id &&
      showWorkCardRequestService({ id: open?.request?.id }),
    queryKey: ["show-work-card-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل بطاقة العمل" : "عرض بطاقة العمل"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647" />}
      underTitleContent={
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {request?.status && <StatusChip status={request?.status?.value} />}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography color="#6C737F" variant="body2">
                رقم الطلب :
              </Typography>
              <Typography color="#6C737F" variant="body2">
                {request?.id}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography color="#6C737F" variant="body2">
                تاريخ الطلب :
              </Typography>
              <Typography color="#6C737F" variant="body2">
                {formatLocalDate(request?.created_at)}
              </Typography>
            </Box>
          </Box>
        </Box>
      }
    >
      {isLoading ? (
        <Typography>جاري التحميل</Typography>
      ) : (
        <EditWorkCardForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
