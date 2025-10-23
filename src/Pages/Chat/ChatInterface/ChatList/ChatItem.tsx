import {
  Box,
  IconButton,
  ListItem,
  ListItemButton,
  Typography,
} from "@mui/material";
import { useCallback, useState } from "react";
import DeleteDialogue from "../../../../Components/DeleteDialogue";
import { formatTimeAgo } from "../../../../utils/helpers/convertDate";
import { useChat } from "../../context/ChatContext";
import StreamingMessage from "../MessagesList/StreamingMessage";
import EditChat from "./EditChat";

type Props = {
  chat: any;
  selected: boolean;
};

export default function ChatItem({ chat, selected }: Props) {
  const { animateTitle, setAnimateTitle, setStreamData } = useChat();
  const [isEditing, setIsEditing] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState<boolean>(false);

  const openDelete = useCallback(() => setDeleteOpen(true), []);
  const closeDelete = useCallback(() => setDeleteOpen(false), []);

  return (
    <>
      <DeleteDialogue
        open={!!deleteOpen}
        close={closeDelete}
        onDelete={() => {}}
        title={"Delete_Chat"}
        subtitle={"You_will_delete_chat"}
      />

      <ListItem
        disablePadding
        onClick={() => {
          if (!isEditing) {
            // setCurrentChat(chat);
            setStreamData([]);
          }
        }}
        sx={{
          "& .MuiListItemSecondaryAction-root": {
            opacity: 0,
            zIndex: 2,
          },
          "&:hover": {
            "& .MuiListItemSecondaryAction-root": { opacity: 1 },
            color: "primary.main",
          },
          borderBottom: "1px solid",
          borderColor: "border.secondary",
          py: 1,
          position: "relative",
          "&:before": {
            content: `""`,
            backgroundImage: (theme) =>
              `linear-gradient(180deg, ${theme.palette.primary.main}A3 0%, #FFFFFF 100%)`,
            width: "3px",
            height: "50px",
            position: "absolute",
            left: 0,
            visibility: selected ? "visible" : "hidden",
            zIndex: 2,
          },
        }}
        secondaryAction={
          !isEditing && (
            <Box
              sx={{
                transitionProperty: "all",
                transitionTimingFunction: "cubic-bezier(.4,0,.2,1)",
                transitionDuration: ".15s",
                backgroundImage:
                  "radial-gradient(closest-side, rgb(255, 255, 255) 50%, rgba(0, 0, 0, 0))",
                py: 1,
                pl: 2,
              }}
            >
              <IconButton
                size="small"
                sx={{
                  "&:hover": { scale: 1.1 },
                  border: "1px solid",
                  borderColor: "border.secondary",
                  color: "text.primary",
                }}
                disableRipple
                // disabled={isDeleting}
                onClick={(e) => {
                  e?.stopPropagation();
                  e?.preventDefault();
                  setIsEditing(true);
                }}
              >
                {/* <GoPencil size={18} /> */}
                edit
              </IconButton>
              <IconButton
                size="small"
                disableRipple
                // loading={isDeleting}
                onClick={(e) => {
                  e?.stopPropagation();
                  e?.preventDefault();
                  openDelete();
                }}
                sx={{
                  backgroundColor: "error.main",
                  color: "#fff",
                  "&:hover": { scale: 1.1 },
                  ml: 0.5,
                }}
              >
                {/* <CloseRoundedIcon sx={{ fontSize: "18px" }} /> */}x
              </IconButton>
            </Box>
          )
        }
      >
        <ListItemButton
          sx={{ "&:hover": { backgroundColor: "white" }, py: 0 }}
          disableRipple={isEditing}
        >
          <Box sx={{ display: "flex", alignItems: "flex-start", width: 1 }}>
            <Box sx={{ mt: 0.5 }}>message </Box>
            <Box sx={{ pl: 2, width: 1 }}>
              <Typography variant="body2" sx={{ my: 0, fontSize: "12px" }}>
                {isEditing ? (
                  <EditChat
                    id={chat?.id}
                    setIsEditing={setIsEditing}
                    title={chat?.title || chat?.name}
                  />
                ) : animateTitle === chat?.id && chat?.title ? (
                  <StreamingMessage
                    message={chat?.title}
                    onComplete={() => setAnimateTitle(null)}
                  />
                ) : (
                  <>{chat?.title || chat?.name}</>
                )}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.5,
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                {formatTimeAgo(
                  chat?.latest_output_message?.created_at || chat?.created_at
                )}
              </Typography>
            </Box>
          </Box>
        </ListItemButton>
      </ListItem>
    </>
  );
}
