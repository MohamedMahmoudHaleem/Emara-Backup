import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { showWebExRequestService } from "@/services/webEx";
import { Box, Chip, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { TWebExAppMeetingRequest } from "../../WebExAppTypes";
import EditWebExForm from "./EditWebExForm";

type Props = {
  open: {
    open: boolean;
    request?: TWebExAppMeetingRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function EditWebExModal({ open, onClose, openEditMode }: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id && showWebExRequestService({ id: open?.request?.id }),
    queryKey: ["show-webEx-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل طلب WebEx" : "عرض طلب WebEx"}
      icon={<SvgColor src="/assets/images/icons/file.svg" />}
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
        <Loader />
      ) : (
        <EditWebExForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
