import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { showMediaCoverageService } from "@/services/mediaCoverage";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { TMediaCoverage } from "../../mediaCoverage.type";
import EditMediaCoverageForm from "./EditMediaCoverageForm";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = {
  open: {
    open: boolean;
    request?: TMediaCoverage | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function EditMediaCoverageModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id && showMediaCoverageService({ id: open?.request?.id }),
    queryKey: ["show-media-coverage", open?.request?.id],
    enabled: !!open?.request?.id,
  });

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={
        open?.isEditing
          ? "تعديل طلب التغطية الإعلامية"
          : "عرض طلب التغطية الإعلامية"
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
          {data?.status && data?.status && (
            <StatusChip status={data?.status?.value} />
          )}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography color="#6C737F" variant="body2">
                رقم الطلب :
              </Typography>
              <Typography color="#6C737F" variant="body2">
                {data?.id}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography color="#6C737F" variant="body2">
                تاريخ الطلب :
              </Typography>
              <Typography color="#6C737F" variant="body2">
                {formatLocalDate(data?.created_at)}
              </Typography>
            </Box>
          </Box>
        </Box>
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <EditMediaCoverageForm
          request={data}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
