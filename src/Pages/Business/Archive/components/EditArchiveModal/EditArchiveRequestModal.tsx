import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { Typography } from "@mui/material";

import StatusChip from "@/Components/StatusChip";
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
      title={"عرض الملف"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        <StatusChip
          status={request?.status?.value}
          text={request?.status?.label}
          {...(request?.status?.value === "archived"
            ? { backgroundColor: "#F9FAFB", color: "#1F2A37" }
            : { backgroundColor: "#ECFDF3", color: "#085D3A" })}
        />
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

