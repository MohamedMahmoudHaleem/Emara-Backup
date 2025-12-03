import {
  deleteShareFileService,
  favoriteShareFileService,
  unfavoriteShareFileService,
} from "@/services/shareFiles";
import { getArabicDate } from "@/utils/helpers/getArabicDate";
import useToaster from "@/utils/hooks/useSnackbar";
import DeleteDialogue from "@Components/DeleteDialogue";
import SettingsButton from "@Components/SettingsButton";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Avatar, Box, IconButton, styled, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { type ShareFile } from "./shareFiles.types";

const AttendingBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  borderRadius: 4,
  padding: "0px 8px",
  gap: "5px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));

const FavoriteButton = styled(IconButton)(
  ({ isFavorite }: { isFavorite: boolean }) => ({
    display: "flex",
    alignItems: "center",
    borderRadius: 4,
    padding: "0px 8px",
    gap: "5px",
    width: "fit-content",
    cursor: "pointer",
    border: `1px solid ${isFavorite ? "#F79009" : "#E5E7EB"}`,
    backgroundColor: "transparent",
    color: isFavorite ? "#F79009" : "#6C737F",
    textTransform: "none",
    minWidth: "auto",
    "&:hover": {
      backgroundColor: "transparent",
      borderColor: isFavorite ? "#F79009" : "#E5E7EB",
    },
  })
);

type Props = {
  file: ShareFile;
  onRefetch: () => void;
};

export default function FileCard({ file, onRefetch }: Props) {
  const toast = useToaster();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const deleteMutation = useMutation({
    mutationFn: () => deleteShareFileService({ id: file.id }),
    onSuccess: () => {
      toast.success({
        title: "تم الحذف",
        msg: "تم حذف الملف بنجاح.",
      });
      onRefetch();
      setDeleteDialogOpen(false);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر حذف الملف. حاول مرة أخرى.",
      });
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: () =>
      file.is_favorite
        ? unfavoriteShareFileService({ id: file.id })
        : favoriteShareFileService({ id: file.id }),
    onSuccess: (response) => {
      if (response?.code === 200 || response?.success) {
        toast.success({
          title: file.is_favorite ? "تم إلغاء المفضلة" : "تم الإضافة للمفضلة",
          msg: file.is_favorite
            ? "تم إلغاء إضافة الملف للمفضلة."
            : "تم إضافة الملف للمفضلة.",
        });
        onRefetch();
        return;
      }
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: response?.message ?? "تعذر تحديث حالة المفضلة.",
      });
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر تحديث حالة المفضلة. حاول مرة أخرى.",
      });
    },
  });

  const menuItems = useMemo(
    () => [
      ...(file.actions.is_deletable
        ? [
            {
              label: "حذف الملف",
              icon: "/assets/images/icons/delete.svg",
              color: "#B54708",
              onClick: () => setDeleteDialogOpen(true),
            },
          ]
        : []),
      ...(file.actions.is_favoritable || file.actions.is_unfavoritable
        ? [
            {
              icon: file.is_favorite
                ? "/assets/images/icons/Astar.svg"
                : "/assets/images/icons/star.svg",
              label: file.is_favorite ? "حذف من المفضلة" : "اضافة للمفضلة",
              onClick: () => favoriteMutation.mutate(),
              loading: favoriteMutation.isPending,
            },
          ]
        : []),
    ],
    [file.actions, file.is_favorite, favoriteMutation]
  );

  const fileExtension = file.attachment.extension.toUpperCase();

  return (
    <>
      <Box
        sx={{
          borderRadius: "16px",
          p: 2,
          backgroundColor: "bg.secondary",
          height: "100%",
        }}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          mb={3}
        >
          <Box
            sx={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              backgroundColor: "#fff",
              display: "grid",
              placeItems: "center",
            }}
          >
            <SvgColor
              src="/assets/images/icons/document.svg"
              width={24}
              color="#067647"
            />
          </Box>
          {menuItems.length > 0 && <SettingsButton menuItems={menuItems} />}
        </Box>

        <Typography fontWeight={700} variant="h6" mb={1}>
          {file.title}
        </Typography>
        <Typography mb={2} color="text.secondary">
          {file.description}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 3 }}>
          <Typography
            sx={{ backgroundColor: "#EFF8FF", px: 2, borderRadius: "9999px" }}
            color="#1849A9"
            fontWeight={500}
          >
            {file.size.human}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <Avatar
            src={file.user.avatar?.url}
            alt={file.user.name}
            style={{ width: 32, height: 32 }}
          >
            {file.user.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Typography fontWeight={700} variant="caption">
            {file.user.name}
          </Typography>
        </Box>

        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <AttendingBox>
              <SvgColor src="/assets/images/icons/calendar.svg" width={14} />
              <Typography fontWeight={500} variant="caption">
                {getArabicDate(file.created_at.date)}
              </Typography>
            </AttendingBox>

            {file.is_favorite && (
              <FavoriteButton isFavorite={file.is_favorite}>
                <SvgColor
                  width={14}
                  src="/assets/images/icons/Astar.svg"
                  color={file.is_favorite ? "#F79009" : "#6C737F"}
                />
                <Typography fontWeight={500} variant="caption">
                  مفضلة
                </Typography>
              </FavoriteButton>
            )}

            {/* PDF Button */}
            <AttendingBox>
              <SvgColor src="/assets/images/icons/document.svg" width={14} />
              <Typography fontWeight={500} variant="caption">
                {fileExtension}
              </Typography>
            </AttendingBox>
          </Box>
        </Box>
      </Box>

      <DeleteDialogue
        open={deleteDialogOpen}
        close={() => setDeleteDialogOpen(false)}
        title="حذف الملف"
        subtitle="هل أنت متأكد من رغبتك في حذف هذا الملف؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={() => deleteMutation.mutate()}
        loading={deleteMutation.isPending}
      />
    </>
  );
}
