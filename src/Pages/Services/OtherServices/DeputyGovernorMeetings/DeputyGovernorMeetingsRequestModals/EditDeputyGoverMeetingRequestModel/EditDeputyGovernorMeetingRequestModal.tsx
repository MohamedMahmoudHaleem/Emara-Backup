import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { showDeputyGovernorMeetingRequestService } from "@/services/deputyGovernorMeetings";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { TDeputyGovernorMeetingRequest } from "../../deputyGovernorMeetings.type";
import EditDeputyMeetingsForm from "./EditDeputyMeetingsForm";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = {
  open: {
    open: boolean;
    request?: TDeputyGovernorMeetingRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function EditDeputyGovernorMeetingRequestModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id &&
      showDeputyGovernorMeetingRequestService({ id: open?.request?.id }),
    queryKey: ["show-deputyGovernorMeetings-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={
        open?.isEditing
          ? "تعديل طلب لقاء وكيل الإمارة"
          : "عرض طلب لقاء وكيل الإمارة"
      }
      icon={<SvgColor src="/assets/images/icons/file.svg" />}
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
        <Loader />
      ) : (
        <EditDeputyMeetingsForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
