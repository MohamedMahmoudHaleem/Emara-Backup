import DeleteDialogue from "@/Components/DeleteDialogue";
import { deleteNoteService } from "@/services/notes";
import { getArabicDate } from "@/utils/helpers/getArabicDate";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import useToaster from "@/utils/hooks/useSnackbar";
import SettingsButton from "@Components/SettingsButton";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, styled, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { TNote } from "./note.type";

const AttendingBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  borderRadius: 4,
  padding: "0px 8px",
  gap: "5px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
  backgroundColor: "#F9FAFB",
}));

const BoxStyled = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "right",
  width: "fit-content",
  gap: 2,
}));

type NoteCardProps = {
  note: TNote;
  openNotesModal: any;
};

export default function NoteCard({ note, openNotesModal }: NoteCardProps) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteMutation = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteNoteService({ id: openDeleteModal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-notes"] });
      invalidateChartQueries(queryClient, "notes");
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف الملاحظة.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const menuItems = [
    ...(note.actions.is_editable
      ? [
          {
            label: "تعديل الملاحظة",
            icon: "/assets/images/icons/edit.svg",
            color: "black",
            onClick: () => openNotesModal(note, true),
          },
        ]
      : []),
    ...(note.actions.is_deletable
      ? [
          {
            label: "حذف الملاحظة",
            icon: "/assets/images/icons/delete.svg",
            color: "#B54708",
            onClick: () => handleDeleteRequest(note?.id),
          },
        ]
      : []),
  ];

  return (
    <>
      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف الملاحظة"
        subtitle="هل أنت متأكد من أنك تريد حذف  الملاحظة  لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteMutation.mutate}
      />

      <Box
        sx={{
          borderRadius: "16px",
          p: 2,
          backgroundColor: "#F3F4F6",
          height: "100%",
          cursor: "pointer",
        }}
        onClick={() => openNotesModal(note)}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
        >
          <Box
            sx={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              backgroundColor: "#fff",
              display: "grid",
              placeItems: "center",
              mb: 3,
            }}
          >
            <SvgColor
              src="/assets/images/icons/notes/note.svg"
              width={24}
              color="#067647"
            />
          </Box>

          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            {note?.is_pinned && (
              <img src={`/assets/images/icons/filled-pin.svg`} width={16} />
            )}
            {menuItems.length > 0 && <SettingsButton menuItems={menuItems} />}
          </Box>
        </Box>

        <Typography fontWeight={700} variant="h6" mb={1}>
          {note?.title}
        </Typography>
        <Typography>{note.description}</Typography>
        <Box sx={{ display: "flex", my: 3 }}>
          <StatusChip status="normal" text={note?.type?.label} />
        </Box>

        <BoxStyled>
          <AttendingBox>
            <SvgColor src={`/assets/images/icons/calendar.svg`} width={14} />
            <Typography fontWeight={500} variant="caption">
              {getArabicDate(note?.created_at?.date)}
            </Typography>
          </AttendingBox>
          {note?.is_favorite && (
            <AttendingBox
              sx={{ backgroundColor: `#FFFAEB`, borderColor: "#FEDF89" }}
            >
              <BoxStyled>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <SvgColor
                    src={`/assets/images/icons/Astar.svg`}
                    width={14}
                    color="#93370D"
                  />
                  <Typography
                    fontWeight={500}
                    variant="caption"
                    color="#93370D"
                  >
                    مفضلة
                  </Typography>
                </Box>
              </BoxStyled>
            </AttendingBox>
          )}
        </BoxStyled>
      </Box>
    </>
  );
}
