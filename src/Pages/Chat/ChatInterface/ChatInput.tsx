import {
  Box,
  Button,
  IconButton,
  InputBase,
  Tooltip,
  type SxProps,
} from "@mui/material";
import { useState } from "react";

export default function ChatInput({ boxSx }: { boxSx?: SxProps }) {
  const [prompt, setPrompt] = useState("");
  const [isPending, setIsPending] = useState(false);

  return (
    <Box
      sx={{
        p: 2,
        borderTop: "1px solid",
        borderColor: "border.secondary",
        ...boxSx,
      }}
    >
      <Box
        sx={{
          width: 1,
          borderRadius: "8px",
          px: 2,
          backgroundColor: "#F3F4F6",
        }}
      >
        {/* <Tooltip title="Attach Image">
          <IconButton>
            <Image />
          </IconButton>
        </Tooltip>
        <Tooltip title="Attach File">
          <IconButton>
            <InsertDriveFile />
          </IconButton>
        </Tooltip> */}
        <InputBase
          fullWidth
          placeholder={"اكتب رسالتك هنا..."}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          // disabled={
          //   isPending || isCreating || isStopping || isCreatingMessage
          // }
          sx={{ ml: 1, flex: 1, py: 1.2 }}
          // onKeyDown={(event) => {
          //   if (
          //     event?.key === "Enter" &&
          //     !isPending &&
          //     !isCreating &&
          //     !isCreatingMessage &&
          //     !isStopping
          //   ) {
          //     event?.preventDefault();

          //     if (serviceKey) {
          //       handleCreate();
          //     } else {
          //       handleSend();
          //     }
          //   }
          // }}
          multiline
          maxRows={3}
          minRows={2}
        />
      </Box>
      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 2,
        }}
      >
        <IconButton>
          <img src="/assets/images/icons/chat/attach.svg" alt="" />
        </IconButton>
        <IconButton>
          <img src="/assets/images/icons/chat/emoji.svg" alt="" />
        </IconButton>

        {isPending ? (
          <Tooltip title="Stop">
            <Button
              color="primary"
              // onClick={() => chatId && stopChat(chatId)}
              sx={{
                borderRadius: "1rem",
                p: 1.5,
                minWidth: "unset",
                width: 52,
                height: 52,
              }}
              variant="contained"
              // loading={isCreating || isStopping}
            >
              <img
                width={24}
                height={24}
                src={"/assets/images/icons/chat/stop-circle.svg"}
                alt=""
              />
            </Button>
          </Tooltip>
        ) : (
          <Tooltip title="Send">
            <Button
              // onClick={() => {
              //   if (serviceKey) {
              //     handleCreate();
              //   } else {
              //     handleSend();
              //   }
              // }}

              disabled={!prompt}
              variant="contained"
              // loading={isCreating || isCreatingMessage}
              endIcon={<img src="/assets/images/icons/chat/send.svg" alt="" />}
            >
              إرسال
            </Button>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}
