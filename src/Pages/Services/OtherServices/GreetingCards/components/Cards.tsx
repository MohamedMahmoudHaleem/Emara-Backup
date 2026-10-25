import DeleteDialogue from "@/Components/DeleteDialogue";
import { deleteGreetingCardService } from "@/services/greetingCards";
import { IDateTime } from "@/types/dateTime.type";
import useToaster from "@/utils/hooks/useSnackbar";
import SettingsButton from "@Components/SettingsButton";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import { Box, Grid, Skeleton, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

export interface Avatar {
  id: number;
  file_name: string;
  name: string;
  extension: string;
  mime_type: string;
  url: string;
}

export interface Recipient {
  id: number;
  name: string;
  avatar: Avatar;
}

export interface OptionValue {
  value: string;
  label: string;
}

export interface GreetingCardActions {
  is_deletable: boolean;
}

export interface GreetingCard {
  id: number;
  title: string;
  type: OptionValue;
  template: OptionValue;
  message: string;
  is_public: boolean;
  is_mailable: boolean;
  status: OptionValue;
  to: Recipient[];
  from: Recipient | null;
  actions: GreetingCardActions;
  created_at: IDateTime;
}

interface CardsProps {
  data: GreetingCard[] | undefined;
  isLoading: boolean;
}

export default function Cards({ data, isLoading }: CardsProps) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const [deleteOpen, setDeleteOpen] = useState<number>();
  const openDelete = useCallback((id: number) => setDeleteOpen(id), []);
  const closeDelete = useCallback(() => setDeleteOpen(undefined), []);

  const deleteArchiveRequest = useMutation({
    mutationFn: async () => {
      if (deleteOpen)
        return await deleteGreetingCardService({
          id: deleteOpen,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-greeting-cards"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الطلب الخاص بك",
      });

      closeDelete();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <>
      <DeleteDialogue
        open={!!deleteOpen}
        close={closeDelete}
        title="حذف البطاقة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذه البطاقة؟"
        onDelete={deleteArchiveRequest.mutate}
        loading={deleteArchiveRequest.isPending}
      />

      <Grid container spacing={2.5} mt={2}>
        {isLoading ? (
          <Skeleton variant="rectangular" width={100} height={100} />
        ) : (
          data?.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <Box
                sx={{
                  bgcolor: "#F3F4F6",
                  p: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.2rem",
                }}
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
                      src={
                        {
                          foundation_day: "/assets/images/icons/foundation.svg",
                          saudi_national_day:
                            "/assets/images/icons/national.svg",
                        }[item?.type?.value] || "/assets/images/icons/moon.svg"
                      }
                    />
                  </Box>
                  {item?.actions?.is_deletable && (
                    <SettingsButton
                      menuItems={[
                        {
                          label: "حذف البطاقة",
                          icon: "/assets/images/icons/delete.svg",
                          color: "#B54708",
                          onClick: () => openDelete(item?.id),
                        },
                      ]}
                    />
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
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#1F2A37",
                      fontSize: "16px",
                      fontWeight: "400",
                    }}
                  >
                    {item.message}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", gap: ".5rem" }}>
                  <StatusChip status="normal" text={item.type.label} />
                  <StatusChip
                    removeDot
                    status="completed"
                    text={item.status.label}
                    color={
                      item?.status?.value === "sent" ? "#1F2A37" : undefined
                    }
                    backgroundColor={
                      item?.status?.value === "sent" ? "#F9FAFB" : undefined
                    }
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
                    {formatLocalDate(item?.created_at)}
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
                      src="/assets/images/icons/user.svg"
                    />
                    إلى:{" "}
                    {item?.to?.length > 0
                      ? item?.to?.map((recipient) => recipient.name).join(", ")
                      : "عامه"}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))
        )}
      </Grid>
    </>
  );
}
