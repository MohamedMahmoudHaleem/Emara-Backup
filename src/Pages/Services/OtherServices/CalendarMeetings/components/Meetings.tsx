import DeleteDialogue from "@/Components/DeleteDialogue";
import SettingsButton from "@/Components/SettingsButton";
import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { cancelMeetingsRequestService } from "@/services/meetings";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Grid, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { Meeting } from "./types/meeting";
import { formatLocalDate, formatLocalTime } from "@/utils/helpers/formatLocalDate";

interface AnnualCalendarProps {
  meetings: Meeting[];
  openMeetingModal?: (meeting: Meeting, isEditing?: boolean) => void;
}

export const duration = {
  "30": "30 دقيقة",
  "60": "ساعة",
  "90": "ساعة و30 دقيقة",
  "120": "ساعتان",
  "180": "3 ساعات",
};

export default function Meetings({
  meetings,
  openMeetingModal = () => {},
}: AnnualCalendarProps) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const [deleteOpen, setDeleteOpen] = useState<number>();

  const openDelete = useCallback((v: number) => setDeleteOpen(v), []);
  const closeDelete = useCallback(() => setDeleteOpen(undefined), []);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (deleteOpen)
        return await cancelMeetingsRequestService({
          id: deleteOpen,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-meetings"] });
      toast.success({
        title: "تم الإلغاء!",
        msg: "تم إلغاء الاجتماع الخاص بك",
      });

      closeDelete();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const getMenuItems = useCallback(
    (item: Meeting) => [
      ...(item?.actions?.is_editable
        ? [
            {
              label: "تعديل",
              icon: "/assets/images/icons/edit.svg",
              onClick: () => openMeetingModal(item, true),
            },
          ]
        : []),
      ...(item?.actions?.is_cancelable
        ? [
            {
              label: "إلغاء الإجتماع",
              icon: "/assets/images/icons/delete.svg",
              color: "#B54708",
              onClick: () => openDelete(item?.id),
            },
          ]
        : []),
    ],
    [openMeetingModal, openDelete],
  );

  return (
    <Box>
      <DeleteDialogue
        title="إلغاء الاجتماع"
        subtitle="هل أنت متأكد من إلغاء هذا الإجتماع؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
        open={!!deleteOpen}
        onDelete={mutate}
        close={closeDelete}
        loading={isPending}
        btnText="إلغاء الاجتماع"
        btnCancelText="تراجع"
      />

      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {meetings?.map((item) => {
          const menuItems = getMenuItems(item);

          return (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <Box
                sx={{
                  bgcolor: "#F3F4F6",
                  p: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.2rem",
                  cursor: "pointer",
                  borderRadius: "16px",
                }}
                onClick={() => openMeetingModal(item)}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      backgroundColor: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "content-box",
                    }}
                  >
                    <SvgColor
                      color="#067647"
                      width={24}
                      src="/assets/images/icons/calendar.svg"
                    />
                  </Box>
                  {menuItems?.length > 0 ? (
                    <SettingsButton menuItems={menuItems} />
                  ) : (
                    <div />
                  )}
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: ".5rem",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#1F2A37",
                      fontSize: "18px",
                      fontWeight: "700",
                    }}
                  >
                    {item?.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#1F2A37",
                      fontSize: "16px",
                      fontWeight: "400",
                    }}
                  >
                    {item?.description}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", gap: ".5rem" }}>
                  <StatusChip
                    status={
                      {
                        todo: "urgent",
                        upcoming: "upcoming",
                        done: "completed",
                      }[item?.status?.value as string] as StatusType
                    }
                    text={item?.status?.label}
                  />

                  <StatusChip
                    removeDot
                    status={"urgent"}
                    text={item?.type?.label}
                  />
                </Box>
                <Box sx={{ display: "flex", gap: ".3rem" }}>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#1F2A37",
                      fontWeight: "400",
                      display: "flex",
                      alignItems: "center",
                      gap: ".2rem",
                      mt: ".4rem",
                      border: "solid 1px #E5E7EB",
                      borderRadius: "4px",
                      p: "2px 4px",
                      backgroundColor: "#F9FAFB",
                    }}
                  >
                    <SvgColor
                      color="#000"
                      width={12}
                      src="/assets/images/icons/calendar.svg"
                    />
                    {formatLocalDate(item?.scheduled_at)}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "12px",
                      color: "#1F2A37",
                      fontWeight: "400",
                      display: "flex",
                      alignItems: "center",
                      gap: ".2rem",
                      mt: ".4rem",
                      border: "solid 1px #E5E7EB",
                      borderRadius: "4px",
                      p: "2px 4px",
                      backgroundColor: "#F9FAFB",
                    }}
                  >
                    <SvgColor
                      color="#000"
                      width={12}
                      src="/assets/images/icons/timing.svg"
                    />
                    {formatLocalTime(item?.scheduled_at)}
                  </Typography>
                  {item?.reminder && (
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: "#1F2A37",
                        fontWeight: "400",
                        display: "flex",
                        alignItems: "center",
                        gap: ".2rem",
                        mt: ".4rem",
                        border: "solid 1px #E5E7EB",
                        borderRadius: "4px",
                        p: "2px 4px",
                        backgroundColor: "#F9FAFB",
                      }}
                    >
                      <SvgColor
                        color="#000"
                        width={12}
                        src="/assets/images/icons/bell.svg"
                      />
                      {item?.reminder && duration[item?.reminder]}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
