import { Drawer, IconButton, useMediaQuery, useTheme } from "@mui/material";
import { type Dispatch, useEffect, useState } from "react";

type Props = {
  setServicesOpen: Dispatch<React.SetStateAction<boolean>>;
  servicesOpen: boolean;
};

export default function ChatDrawer({ setServicesOpen, servicesOpen }: Props) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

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
          open={servicesOpen}
          onClose={() => setServicesOpen(false)}
          PaperProps={{ sx: { position: "absolute" } }}
          slotProps={{ backdrop: { sx: { position: "absolute" } } }}
          ModalProps={{
            container: drawerContainer,
            sx: { position: "absolute" },
          }}
          variant="temporary"
          sx={{ display: { xs: "block", md: "none" } }}
        >
          <IconButton
            sx={{
              position: "absolute",
              top: 0,
              right: 0,
              p: 0,
            }}
            onClick={() => setServicesOpen(false)}
            size="small"
          >
            x
          </IconButton>
        </Drawer>
      )}

      {!isMobile && (
        <Drawer
          open={servicesOpen}
          onClose={() => setServicesOpen(false)}
          variant="persistent"
          anchor="right"
          PaperProps={{
            sx: { position: "absolute", width: 1, border: "none" },
          }}
          ModalProps={{
            container: drawerContainer,
            sx: { position: "absolute" },
          }}
          sx={{ display: { xs: "none", md: "block" }, width: 1 }}
        ></Drawer>
      )}
    </>
  );
}
