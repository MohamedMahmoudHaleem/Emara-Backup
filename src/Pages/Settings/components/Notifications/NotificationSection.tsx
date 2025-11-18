import { Box, Typography } from "@mui/material";
import NotificationItem from "./NotificationItem";
import { INotificationItem } from "./types/notification.type";

const NotificationSection = ({
  title,
  items,
}: {
  title: string;
  items: INotificationItem[];
}) => (
  <Box sx={{ mt: "2rem" }}>
    <Typography
      component="h1"
      sx={{
        fontSize: "18px",
        color: "#161616",
        fontWeight: "700",
        mb: "1rem",
      }}
    >
      {title}
    </Typography>

    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
      }}
    >
      {items.map((item) => (
        <NotificationItem key={item?.key} item={item} />
      ))}
    </Box>
  </Box>
);

export default NotificationSection;
