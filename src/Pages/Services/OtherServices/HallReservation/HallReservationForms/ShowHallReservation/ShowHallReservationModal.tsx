import CustomModal from "@/Components/CustomModal";
import Loader from "@/Components/Loader";
import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { showHallReservationService } from "@/services/hallReservation";
import { Box, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { IHallReservation } from "../../types/hallReservation.type";
import EditHallReservationForm from "./EditHallReservationForm";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = {
  open: {
    open: boolean;
    request?: IHallReservation | null;
    isEditing?: boolean;
  };
  onClose: () => void;
  openEditMode: () => void;
};
export default function ShowHallReservationModal({
  open,
  onClose,
  openEditMode,
}: Props) {
  const { data, isLoading } = useQuery<IHallReservation>({
    queryFn: async () =>
      open?.request?.id &&
      showHallReservationService({ id: open?.request?.id }),
    queryKey: ["show-hall-reservation", open?.request?.id],
    enabled: !!open?.request?.id,
  });

  return (
    <CustomModal
      open={open?.open}
      onClose={onClose}
      title={open?.isEditing ? "تعديل طلب حجز القاعة" : "عرض طلب حجز القاعة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
      underTitleContent={
        data && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            {data?.status && (
              <StatusChip status={data?.status?.value as StatusType} />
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
                  {formatLocalDate(data?.reserved_at)}
                </Typography>
              </Box>
            </Box>
          </Box>
        )
      }
    >
      {isLoading ? (
        <Loader />
      ) : (
        <EditHallReservationForm
          request={data}
          editing={open?.isEditing}
          onClose={onClose}
          openEditMode={openEditMode}
        />
      )}
    </CustomModal>
  );
}
