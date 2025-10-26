import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import BreadCrumbs from "../../Components/BreadCrumbs";
import SectionTitle from "../../Components/SectionTitle";
import ChatDrawer from "./ChatDrawer";
import ChatInterface from "./ChatInterface/ChatInterface";
import ChatList from "./ChatInterface/ChatList/ChatList";
import { ChatProvider } from "./context/ChatContext";

export type THeight = string | { xs?: string; md?: string; lg?: string };

type Props = { chatHeight?: THeight };

export default function MainChat({
  chatHeight = { xs: "80dvh", md: "86dvh" },
}: Props) {
  return (
    <ChatProvider>
      <BreadCrumbs
        crumbs={[{ name: "الرئيسية", path: "/" }, { name: "المحادثات" }]}
      />

      <SectionTitle
        title="المحادثات"
        description="تواصل مع زملائك والأقسام المختلفة"
        sx={{ my: 5 }}
      />

      <Box>
        <Grid
          id="drawer-container"
          container
          sx={{
            borderRadius: "1rem",
            border: "1px solid",
            borderColor: "border.secondary",
            overflow: "hidden",
            height: chatHeight,
            position: "relative",
          }}
        >
          <ChatDrawer />
          <Grid
            size={{ xs: 0, lg: 4 }}
            sx={{ display: { xs: "none", lg: "grid" } }}
          >
            <ChatList />
          </Grid>

          <Grid size={{ xs: 12, lg: 8 }}>
            <ChatInterface chatHeight={chatHeight} />
          </Grid>
        </Grid>
      </Box>
    </ChatProvider>
  );
}
