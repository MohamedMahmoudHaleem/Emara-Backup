import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { showClinicService } from "@/services/clinic";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { IClinic } from "../../types/clinic.type";
import EditClinicRequestForm from "./EditClinicRequestForm";

type Props = {
  open: {
    open: boolean;
    request?: IClinic | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function ShowClinicRequestModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery<IClinic>({
    queryFn: async () =>
      open?.request?.id && showClinicService({ id: open?.request?.id }),
    queryKey: ["show-clinic", open?.request?.id],
    enabled: !!open?.request?.id,
  });

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل طلب حجز موعد" : "عرض طلب حجز موعد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        data && (
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography color="#6C737F">رقم الطلب: {data?.id}</Typography>
              {data?.status && (
                <StatusChip status={data?.status?.value as StatusType} />
              )}
            </Box>
            <Typography color="#6C737F">
              تاريخ الطلب: {data?.reserved_at?.date}
            </Typography>
          </Box>
        )
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <EditClinicRequestForm
          request={data}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
