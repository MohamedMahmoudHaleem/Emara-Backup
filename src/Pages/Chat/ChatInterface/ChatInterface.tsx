import { Box, Grid } from "@mui/material";
import type { THeight } from "../Chat";
import ChatHeader from "./ChatHeader/ChatHeader";
import ChatInput from "./ChatInput";
import MessagesList from "./MessagesList/MessagesList";

export default function ChatInterface({ chatHeight }: { chatHeight: THeight }) {
  return (
    <>
      <Grid container sx={{ height: chatHeight }} spacing={2}>
        <Grid size={{ xs: 12 }} sx={{ height: 1 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              height: 1,
              position: "relative",
            }}
          >
            <ChatHeader />

            {/* {!isPending &&
              ((!messages?.pages?.length && !streamData?.length) ||
                !chatId) && (
                <Box
                  display="flex"
                  flexDirection="column"
                  sx={{
                    flexGrow: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="h1"
                    fontWeight={700}
                    sx={{
                      color: "#1fa7e0",
                    }}
                  >
                    {t("How_can_help")}
                  </Typography>
                  <Typography variant="h6" sx={{ color: "#A5A5A5" }}>
                    {t("Chat_with_smartest_AI_Experience")}
                  </Typography>
                  {(!chatId || (role && role !== ChatRoles.viewer)) && (
                    <ChatInput
                      chatId={chatId}
                      model={model}
                      serviceKey={!chatId ? service?.key : undefined}
                      boxSx={{
                        border: "none",
                        p: 0,
                        mt: 6,
                        width: 1,
                        maxWidth: "688px",
                      }}
                    />
                  )}
                </Box>
              )} */}

            <>
              <Box display="flex" flexDirection="column" sx={{ flexGrow: 1 }}>
                <MessagesList messages={[]} />
              </Box>

              <ChatInput />
            </>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
