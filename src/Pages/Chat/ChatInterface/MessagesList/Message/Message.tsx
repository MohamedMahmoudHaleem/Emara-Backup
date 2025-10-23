import { Avatar, Box, Typography } from "@mui/material";
import { Fragment } from "react";
import StreamingMessage from "../StreamingMessage";
import TypingDots from "../TypingDots";
import MessageIcons from "./MessageIcons";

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
      flexDirection={isUser ? "row-reverse" : "row"}
      p={2}
    >
      {isUser && (
        <Avatar
          src={avatarSrc}
          alt={isUser ? "User" : "AI Assistant"}
          sx={{ width: 40, height: 40 }}
        />
      )}
      <Box>
        {isUser && (
          <Typography
            textAlign="right"
            color="primary.dark"
            fontWeight={500}
            sx={{ mb: 0.5 }}
          >
            Me
          </Typography>
        )}
        <Box
          sx={{
            maxWidth: "800px",
            borderRadius: isUser ? "20px 4px 20px 20px" : "20px",
            bgcolor: isUser ? "primary.light" : "rgb(241, 241, 243)",
            backgroundColor: "background.secondary",
            p: 1,
            px: 1.5,
            position: "relative",
            "&:hover": {
              "& .MuiIconButton-root": {
                opacity: 1,
              },
            },
          }}
        >
          {files?.map((file: any) => (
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
          ))}
          {!files?.length && (
            <>
              <Typography
                variant="body2"
                component={"div"}
                sx={{ width: "min(100%,800px)", overflow: "auto" }}
                dir={hasMoreArabicThanEnglish(message) ? "rtl" : "ltr"}
              >
                {{
                  success: message === "..." ? <TypingDots /> : `${message}`,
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
              <MessageIcons isUser={isUser} content={message} />
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Message;
