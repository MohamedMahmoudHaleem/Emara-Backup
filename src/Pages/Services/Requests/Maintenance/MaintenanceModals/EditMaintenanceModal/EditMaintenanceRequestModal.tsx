import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { Box, Typography } from "@mui/material";

import StatusChip from "@/Components/StatusChip";
import { showMaintenanceRequestService } from "@/services/maintenance";
import { useQuery } from "@tanstack/react-query";
import { TMaintenanceRequest } from "../../maintenance.type";
import EditMaintenanceForm from "./EditMaintenanceForm";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = {
  open: {
    open: boolean;
    request?: TMaintenanceRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};

export default function EditMaintenanceRequestModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id &&
      showMaintenanceRequestService({ id: open?.request?.id }),
    queryKey: ["show-maintenance-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={!open?.isEditing ? "عرض طلب صيانة" : "تعديل طلب صيانة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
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
        <EditMaintenanceForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
