import { Drawer, IconButton, useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import ChatList from "./ChatInterface/ChatList/ChatList";
import { useChat } from "./context/ChatContext";

export default function ChatDrawer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { drawerOpen, setDrawerOpen } = useChat();
  const [drawerContainer, setDrawerContainer] = useState<HTMLElement | null>(
    null
  );

  useEffect(() => {
    setDrawerContainer(document.getElementById("drawer-container"));
  }, []);

  return (
    <>
      {isMobile && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{ sx: { position: "absolute", pt: 1 } }}
          slotProps={{ backdrop: { sx: { position: "absolute" } } }}
          ModalProps={{
            container: drawerContainer,
            sx: { position: "absolute" },
          }}
          variant="temporary"
          keepMounted
        >
          <IconButton
            sx={{
              position: "absolute",
              top: 0,
              right: 0,
              p: 0,
            }}
            onClick={() => setDrawerOpen(false)}
            size="small"
          >
            <img src="/assets/images/icons/close.svg" alt="" />
          </IconButton>
          <ChatList />
        </Drawer>
      )}
    </>
  );
}
