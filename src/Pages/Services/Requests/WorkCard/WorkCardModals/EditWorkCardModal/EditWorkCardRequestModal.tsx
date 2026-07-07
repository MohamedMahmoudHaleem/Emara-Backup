import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { showWorkCardRequestService } from "@/services/workCard";
import { Box, Chip, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { TWorkCardRequest } from "../../workCard.type";
import EditWorkCardForm from "./EditWorkCardForm";

type Props = {
  open: {
    open: boolean;
    request?: TWorkCardRequest | null;
    isEditing?: boolean;
    IsView?: boolean;
  };
  onClose: () => void;
  handleViewEditModal: () => void;
};
export default function EditWorkCardRequestModal({
  open,
  onClose,
  handleViewEditModal,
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
      title={open?.IsView ? "عرض بطاقة العمل" : "تعديل بطاقة العمل"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647" />}
      underTitleContent={
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography color="#6C737F">رقم الطلب: {request?.id}</Typography>
            {request?.status && (
              <Chip
                label={request?.status?.label}
                size="small"
                sx={{
                  bgcolor: "#FFF4E5",
                  color: "#F79009",
                  fontSize: "12px",
                  height: "24px",
                  fontWeight: "800",
                }}
              />
            )}
          </Box>
          <Typography color="#6C737F">
            تاريخ الطلب: {request?.created_at?.human}
          </Typography>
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
          handleViewEditModal={handleViewEditModal}
        />
      )}
    </CustomModal>
  );
}
