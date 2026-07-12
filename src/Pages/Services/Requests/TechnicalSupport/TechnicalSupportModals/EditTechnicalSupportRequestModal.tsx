import StatusChip from "@/Components/StatusChip";
import { showTechnicalSupportRequestService } from "@/services/technicalSupport";
import { IDateTime } from "@/types/dateTime.type";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import EditTechnicalSupportForm from "./EditTechnicalSupportForm";

type TTSRequest = {
  id?: number | string;
  status?: { label?: string; value?: any } | null;
  created_at?: { human?: string } | null;
  employee_name?: string;
  employee_number?: string;
  job_title?: string;
  hired_at?: IDateTime;
  location?: string;
  phone?: string;
  type?: { value?: string; label?: string } | null;
  level?: { value?: string; label?: string } | null;
  description?: string;
  attachments?: any[];
};

type Props = {
  open: {
    open: boolean;
    request?: TTSRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};

export default function EditTechnicalSupportRequestModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id &&
      showTechnicalSupportRequestService({ id: String(open?.request?.id) }),
    queryKey: ["show-technical-support-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = (data?.data || open?.request) as TTSRequest | null;

  return (
    <CustomModal
      isLoading={isLoading}
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل طلب دعم فني" : "عرض طلب دعم فني"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {request?.status?.label && (
            <StatusChip status={request?.status?.value} />
          )}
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
                {request?.created_at?.human}
              </Typography>
            </Box>
          </Box>
        </Box>
      }
    >
      {isLoading ? (
        <Typography>جاري التحميل</Typography>
      ) : (
        <EditTechnicalSupportForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
