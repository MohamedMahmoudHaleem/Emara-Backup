import { getArabicDate } from "@/utils/helpers/getArabicDate";
import SettingsButton from "@Components/SettingsButton";
import StatusChip from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, styled, Typography } from "@mui/material";
import { TNoteRequest } from "./note.type";

const AttendingBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  borderRadius: 4,
  padding: "0px 8px",
  gap: "5px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));
const BoxStyled = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "right",
  width: "fit-content",
  gap: 2,
}));
type NoteCardProps = {
  note: TNoteRequest;
};
export default function NoteCard({ note }: NoteCardProps) {
  return (
    <Box sx={{ borderRadius: "16px", p: 2, backgroundColor: "bg.secondary" }}>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box
          sx={{
            width: "48px",
            height: "48px",
            backgroundColor: "background.paper",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            mb: 3,
          }}
        >
          <img src="/assets/images/icons/notes/note.svg" alt="" />
        </Box>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          {note?.is_pinned && (
            <SvgColor src={`/assets/images/icons/filled-pin.svg`} width={14} />
          )}
          <SettingsButton
            menuItems={[
              {
                label: "حذف الملف",
                icon: "/assets/images/icons/delete.svg",
                color: "#B54708",
              },
            ]}
          />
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
                <Typography fontWeight={500} variant="caption" color="#93370D">
                  مفضلة
                </Typography>
              </Box>
            </BoxStyled>
          </AttendingBox>
        )}
      </BoxStyled>
    </Box>
  );
}
