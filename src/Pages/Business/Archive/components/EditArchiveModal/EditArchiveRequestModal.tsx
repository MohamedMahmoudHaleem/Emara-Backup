import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { Box, Chip, Typography } from "@mui/material";

import { showArchiveService } from "@/services/archives";
import { useQuery } from "@tanstack/react-query";
import { TArchiveRequest } from "../../archive.types";
import EditArchiveForm from "./EditArchiveForm";

type Props = {
  open: {
    open: boolean;
    request?: TArchiveRequest | null;
    isEditing?: boolean;
  };
  onClose: () => void;
};

export default function EditArchiveRequestModal({ open, onClose }: Props) {
  const { data, isLoading } = useQuery({
    queryFn: () =>
      open?.request?.id && showArchiveService({ id: open?.request?.id }),
    queryKey: ["show-archive-request", open?.request?.id],
    enabled: !!open?.request?.id,
  });
  const request = data?.data;

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={"تعديل ملف مؤرشف"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography color="#6C737F">رقم الملف: {request?.id}</Typography>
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
            تاريخ الأرشفة: {request?.archived_at?.human}
          </Typography>
        </Box>
      }
    >
      {isLoading ? (
        <Typography>جاري التحميل</Typography>
      ) : (
        <EditArchiveForm
          request={request}
          editing={open?.isEditing}
          onClose={onClose}
        />
      )}
    </CustomModal>
  );
}

