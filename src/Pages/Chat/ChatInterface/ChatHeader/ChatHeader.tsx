import { Avatar, Box, IconButton, Typography } from "@mui/material";
import SettingsButton from "../../../../Components/SettingsButton";
import { useChat } from "../../context/ChatContext";

const makeAvatarAlt = (text: string) => {
  if (text?.includes(" ")) {
    const splitted = text.split(" ");
    return `${splitted[0][0]}${splitted[1][0]}`;
  }
};

export default function ChatHeader() {
  const { setDrawerOpen } = useChat();
  return (
    <>
      <Box
        sx={{
          minHeight: 70,
          position: "sticky",
          top: 0,
          zIndex: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          bgcolor: "background.dark",
          backdropFilter: "blur(10px) saturate(150%)",
          borderBottom: "1px solid",
          borderColor: "border.secondary",
          p: 2,
        }}
      >
        {/* User Info */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={() => setDrawerOpen((prev: boolean) => !prev)}
            size="small"
            sx={{
              backgroundColor: "bg.secondary",
              width: "40px",
              height: "40px",
              display: { xs: "grid", lg: "none" },
              placeItems: "center",
            }}
          >
            <img
              style={{ width: "20px" }}
              src="/assets/images/icons/menu.svg"
              alt=""
            />
          </IconButton>

          <Avatar
            sx={{
              bgcolor: "#DBD5F5",
              width: 64,
              height: 64,
              fontSize: "0.75rem",
              color: "text.secondary",
            }}
            src={"/assets/images/Image.svg"}
          >
            {makeAvatarAlt("service?.name")}
          </Avatar>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography variant="subtitle1" fontWeight={700}>
              ياسر سعد الدوسري
            </Typography>
            <Typography color="#6C737F">المدير المباشر</Typography>
          </Box>
        </Box>

        {/* Actions */}
        {/* <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {headerContent} */}

        {/* <Box
            sx={{
              alignItems: "center",
              gap: ".8rem",
              display: {
                xs: "none",

                md: "flex",
              },
            }}
          >
            <IconButton
              size="small"
              sx={{
                p: 0,
                borderRadius: "8px",
                width: "40px",
                height: "40px",
                border: "1px solid",
                borderColor: "border.input",
                color: "text.main2",
              }}
              onClick={() => addToFavoriteChat({ id: chatId })}
              loading={isAddingToFavorite}
            >
              <SvgColor
                src={"/assets/images/icons/global/bookmark.svg"}
                width={20}
                height={20}
              />
            </IconButton>
          </Box> */}

        <SettingsButton menuItems={[{ label: "إعدادات" }]} />
        {/* </Box> */}
      </Box>
    </>
  );
}
