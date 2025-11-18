import { SvgColor } from "@/Components/SvgColor";
import { Box, Switch, Typography } from "@mui/material";
import { useEditSettings } from "../../context/EditSettingsContext";
import { INotificationItem } from "./types/notification.type";

type Props = { item: INotificationItem };

export default function NotificationItem({ item }: Props) {
  const { settings, updateSettings, isUpdating } = useEditSettings();

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: ".8rem" }}>
          <Box
            sx={{
              width: "40px",
              height: "40px",
              bgcolor: "#F9FAFB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "100px",
            }}
          >
            <SvgColor width={20} color="#067647" src={item.icon} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontSize: "16px",
                color: "#161616",
                fontWeight: "700",
              }}
            >
              {item.title}
            </Typography>
            <Typography
              sx={{
                fontSize: "14px",
                color: "#384250",
                fontWeight: "400",
              }}
            >
              {item.desc}
            </Typography>
          </Box>
        </Box>

        {/* Switch */}
        <Switch
          checked={!!settings?.[item.key]}
          onChange={(_, c) => updateSettings({ key: item?.key, value: c })}
          disabled={isUpdating}
          sx={{
            "& .MuiSwitch-switchBase.Mui-checked": {
              color: "#067647",
            },
            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
              backgroundColor: "#067647",
            },
          }}
        />
      </Box>
    </>
  );
}
