import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import { showMediaCoverageService } from "@/services/mediaCoverage";
import { Box, Chip, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { TMediaCoverage } from "../../mediaCoverage.type";
import EditMediaCoverageForm from "./EditMediaCoverageForm";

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
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography color="#6C737F">رقم الطلب: {data?.id}</Typography>
            {data?.status && (
              <Chip
                label={data?.status?.label}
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
            تاريخ الطلب: {data?.created_at?.human}
          </Typography>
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
