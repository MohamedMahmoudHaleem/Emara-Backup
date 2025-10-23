import { Drawer, IconButton, useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useState } from "react";
import ChatList from "./ChatInterface/ChatList/ChatList";
import { useChat } from "./context/ChatContext";

export default function ChatDrawer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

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
          slotProps={{
            root: {
              keepMounted: true,
            },
            transition: {
              direction: "left",
            },
            backdrop: { sx: { position: "absolute" } },
            paper: { sx: { position: "absolute", pt: 3 } },
          }}
          ModalProps={{
            container: drawerContainer,
            sx: { position: "absolute" },
          }}
          variant="temporary"
          keepMounted
          anchor="right"
        >
          <IconButton
            sx={{
              position: "absolute",
              top: 5,
              right: 10,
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
