import {
  Avatar,
  Box,
  ListItem,
  ListItemButton,
  Typography,
} from "@mui/material";
import { formatTimeAgo } from "../../../../utils/helpers/convertDate";
import type { IChat } from "../../types/chat.type";

type Props = {
  chat: IChat;
  selected: boolean;
  isLastItem: boolean;
};

export default function ChatItem({ chat, selected, isLastItem }: Props) {
  return (
    <ListItem disablePadding sx={{ py: 0 }}>
      <ListItemButton sx={{ px: 2, py: 0 }}>
        <Box
          sx={{
            width: 1,
            ...(!isLastItem
              ? { borderBottom: "1px solid", borderColor: "border.secondary" }
              : {}),
            px: 2,
            py: 2,
          }}
        >
          {selected && (
            <Box display="flex" justifyContent="flex-end">
              <Box
                width={24}
                height={24}
                sx={{ display: "grid", placeItems: "center" }}
              >
                <Box
                  sx={{
                    backgroundColor: "#1B8354",
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                  }}
                />
              </Box>
            </Box>
          )}
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-end",
              width: 1,
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
              }}
            >
              <Avatar
                src={chat?.icon || ""}
                alt={chat?.title || ""}
                style={{
                  width: 36,
                  height: 36,
                  border: "2px solid #E5E7EB",
                  boxSizing: "border-box",
                }}
              >
                {chat?.title?.charAt(0)?.toUpperCase()}
              </Avatar>
              <Box>
                <Typography component="p" fontWeight={700} variant="caption">
                  {chat?.title || chat?.name}
                </Typography>
                <Typography
                  component="p"
                  variant="caption"
                  color="text.secondary"
                >
                  المدير المباشر
                </Typography>
                <Typography
                  component="p"
                  variant="caption"
                  sx={{
                    WebkitLineClamp: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    wordBreak: "break-word",
                    whiteSpace: "pre-line",
                    width: 1,
                  }}
                >
                  {chat?.latest_output_message?.content}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="caption" sx={{ opacity: 0.5, p: 0, m: 0 }}>
                {formatTimeAgo(
                  chat?.latest_output_message?.created_at || chat?.created_at
                )}
              </Typography>

              {selected && (
                <Box
                  sx={{
                    minWidth: 22,
                    minHeight: 20,
                    display: "grid",
                    placeItems: "center",
                    border: "1px solid",
                    borderColor: "border.secondary",
                    backgroundColor: "bg.secondary",
                    borderRadius: "4px",
                  }}
                >
                  <Typography fontWeight={600} fontSize="10px">
                    5
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </ListItemButton>
    </ListItem>
  );
}
