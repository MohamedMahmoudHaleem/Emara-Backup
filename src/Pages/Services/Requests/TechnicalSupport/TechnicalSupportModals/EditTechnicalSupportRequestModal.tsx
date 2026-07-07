import { showTechnicalSupportRequestService } from "@/services/technicalSupport";
import { IDateTime } from "@/types/dateTime.type";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { Box, Chip, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import EditTechnicalSupportForm from "./EditTechnicalSupportForm";

type TTSRequest = {
  id?: number | string;
  status?: { label?: string } | null;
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
    IsView?: boolean;
  };
  onClose: () => void;
  handleViewEditModal: () => void;
};

export default function EditTechnicalSupportRequestModal({
  open,
  onClose,
  handleViewEditModal,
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
      title={open?.IsView ? "عرض طلب دعم فني" : "تعديل طلب دعم فني"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography color="#6C737F">رقم الطلب: {request?.id}</Typography>
            {request?.status?.label && (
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
        <EditTechnicalSupportForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          handleViewEditModal={handleViewEditModal}
        />
      )}
    </CustomModal>
  );
}
