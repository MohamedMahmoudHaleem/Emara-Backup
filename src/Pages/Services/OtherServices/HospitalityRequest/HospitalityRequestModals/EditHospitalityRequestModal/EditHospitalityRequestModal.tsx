import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { showHospitalityRequestService } from "@/services/hospitalityRequest";
import { Box, Chip, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { THospitalityRequest } from "../../hospitalityRequest.type";
import EditHospitalityForm from "./EditHospitalityForm";

type Props = {
  open: {
    open: boolean;
    request?: THospitalityRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function EditHospitalityRequestModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id &&
      showHospitalityRequestService({ id: open?.request?.id }),
    queryKey: ["show-hospitality-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل طلب الضيافة" : "عرض طلب الضيافة"}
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
        <EditHospitalityForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
