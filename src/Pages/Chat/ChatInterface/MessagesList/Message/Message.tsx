import { Avatar, Box, Typography } from "@mui/material";
import { Fragment } from "react";
import Markdown from "../../../../../Components/MarkDown/Markdown";
import StreamingMessage from "../StreamingMessage";
import TypingDots from "../TypingDots";

function hasMoreArabicThanEnglish(text: string) {
  if (text) {
    const arabicRegex = /[\u0600-\u06FF]/g;
    const englishRegex = /[a-zA-Z]/g;

    const arabicMatches = text?.match?.(arabicRegex) || [];
    const englishMatches = text?.match?.(englishRegex) || [];

    return arabicMatches.length > englishMatches.length;
  }
  return text;
}

interface MessageProps {
  message: string;
  isUser?: boolean;
  avatarSrc: string;
  status: string;
  animate: boolean;
  files?: [];
}

const Message: React.FC<MessageProps> = ({
  message,
  isUser = false,
  avatarSrc,
  status,
  animate,
  files,
}) => {
  return (
    <Box
      display="flex"
      gap={1}
      maxWidth="100%"
      flexDirection={isUser ? "row" : "row-reverse"}
      p={2}
    >
      <Avatar
        src={avatarSrc}
        alt={isUser ? "User" : "AI Assistant"}
        sx={{
          width: 32,
          height: 32,
          border: "2px solid #E5E7EB",
          boxSizing: "content-box",
        }}
      />
      <Box>
        <Typography
          textAlign={isUser ? "right" : "left"}
          fontWeight={700}
          sx={{ mb: 0.5 }}
          variant="caption"
          component="p"
        >
          ياسر سعد الدوسري
        </Typography>
        <Box
          sx={{
            maxWidth: "800px",
            borderRadius: "8px",
            backgroundColor: isUser ? "primary.main" : "#F3F4F6",
            color: isUser ? "#ffffff" : "#1F2A37",
            p: 1,
            px: 1.5,
          }}
        >
          {files?.map(
            (file: {
              id: number;
              name: string;
              full_path: string;
              mime_type: string;
            }) => (
              <Fragment key={file?.id}>
                {file?.mime_type?.includes("image") ? (
                  <Box sx={{ width: 405, height: 405 }}>
                    <img
                      src={file?.full_path}
                      alt=""
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                        borderRadius: "2rem",
                      }}
                    />
                  </Box>
                ) : (
                  file?.name
                )}
              </Fragment>
            )
          )}
          {!files?.length && (
            <>
              <Typography
                variant="body2"
                component={"div"}
                sx={{ width: "min(100%,800px)", overflow: "auto" }}
                dir={hasMoreArabicThanEnglish(message) ? "rtl" : "ltr"}
              >
                {{
                  success:
                    message === "..." ? (
                      <TypingDots />
                    ) : (
                      <Markdown value={message} />
                    ),
                  stopped: <Typography fontWeight={600}>stopped</Typography>,
                  pending: !message && <TypingDots />,
                  running: !message && <TypingDots />,
                  failed: animate ? (
                    <StreamingMessage message={"chat.error"} />
                  ) : (
                    "chat.error"
                  ),
                }[status] || message}
              </Typography>
            </>
          )}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            mt: 1,
            justifyContent: isUser ? "flex-start" : "flex-end",
          }}
          // textAlign={isUser ? "right" : "left"}
        >
          <img src="/assets/images/icons/chat/double-tick.svg" alt="" />
          <Typography variant="caption" color="text.secondary">
            12:00PM
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Message;
