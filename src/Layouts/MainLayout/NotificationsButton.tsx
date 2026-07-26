import CustomToolTip from "@/Components/CustomToolTip";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import {
  getNotificationsData,
  readAllNotificationsService,
  toggleReadStatus,
} from "@/services/notifications";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";

interface INotification {
  title: string;
  message: string;
  id: string;
  is_read: boolean;
  icon: string;
}

export default function NotificationsButton() {
  const queryClient = useQueryClient();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const { data: notificationsData, isLoading } = useQuery({
    queryFn: async () =>
      getNotificationsData({
        page: 1,
        filters: { perPage: 5 },
      }),
    queryKey: ["get-getNotificationsData"],
  });

  const {
    mutate: toggle,
    isPending,
    variables,
  } = useMutation({
    mutationFn: toggleReadStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-getNotificationsData"],
      });
    },
  });

  const { mutate: readAll, isPending: isReadAllPending } = useMutation({
    mutationFn: readAllNotificationsService,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-getNotificationsData"],
      });
    },
  });

  const handleToggle = (id: string, isRead: boolean) => toggle({ id, isRead });

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.preventDefault();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (onClick?: () => void) => () => {
    if (onClick) onClick();
    setAnchorEl(null);
  };
  console.log("====================================");
  console.log(notificationsData?.data);
  console.log("====================================");
  return (
    <>
      <IconButton
        style={{ margin: "0px 10px", width: "40px", height: "40px" }}
        onClick={handleClick}
      >
        <img width={24} src="/assets/images/icons/bell.svg" alt="" />
      </IconButton>

      <Menu
        id="applications-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose()}
        slotProps={{
          root: {
            "aria-labelledby": "applications-button",
          },
          backdrop: {
            onClick: (e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            },
          },
          paper: {
            sx: {
              width: 1,
              maxWidth: 300,
              border: "none",
              maxHeight: 534,
            },
          },
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <MenuItem
          disableRipple
          disableTouchRipple
          sx={{
            "&:hover": { bgcolor: "transparent", cursor: "default" },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography color="#1F2A37" fontWeight={700}>
            الإشعارات
          </Typography>
          <Button
            startIcon={
              <SvgColor
                color="#1B8354"
                src="/assets/images/icons/chat/double-tick.svg"
              />
            }
            onClick={() => readAll()}
            disabled={isReadAllPending || isPending}
          >
            تحديد كمقروءة
          </Button>
        </MenuItem>

        {isLoading && <Loader size={25} />}

        {notificationsData?.data
          ?.slice(0, 4)
          ?.map((notification: INotification, i: number) => {
            const loading = isPending && variables?.id === notification?.id;

            return (
              <MenuItem
                key={notification?.id}
                disableRipple
                disableTouchRipple
                sx={{
                  "&:hover": { bgcolor: "transparent", cursor: "default" },
                  mb: i < 3 ? 1 : 0,
                }}
              >
                <Box
                  sx={{
                    backgroundColor: notification?.is_read
                      ? "#F9FAFB"
                      : "transparent",
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    borderRadius: "8px",
                    width: "100%",
                    gap: 1.25,
                    py: 0.5,
                    px: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      width: "48px",
                      height: "48px",
                      minWidth: "48px",
                      borderRadius: "9999px",
                      backgroundColor: notification?.is_read
                        ? "#fff"
                        : "#F7FDF9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <SvgColor
                      color={"#067647"}
                      width={21.5}
                      src={`/assets/images/icons/${notification?.icon === "clock" ? "timing" : notification?.icon}.svg`}
                    />
                  </Box>

                  <Box>
                    <Typography
                      variant="caption"
                      fontWeight={700}
                      component="h2"
                    >
                      {notification?.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      component="p"
                      sx={{ wordBreak: "break-word", whiteSpace: "pre-line" }}
                    >
                      {notification?.message}
                    </Typography>
                  </Box>

                  <CustomToolTip
                    title={`${
                      notification?.is_read
                        ? "تحديد كغير مقروء"
                        : "تحديد كمقروء"
                    }`}
                  >
                    <IconButton
                      onClick={() =>
                        handleToggle(notification?.id, notification?.is_read)
                      }
                      sx={{ width: "32px", height: "32px" }}
                      loading={loading}
                    >
                      <SvgColor
                        src={`/assets/images/icons/${
                          notification?.is_read ? "eye-off" : "eye"
                        }.svg`}
                        color={loading ? "#fcfcfc" : "#000"}
                        width={20}
                      />
                    </IconButton>
                  </CustomToolTip>
                </Box>
              </MenuItem>
            );
          })}

        <MenuItem
          disableRipple
          disableTouchRipple
          sx={{
            "&:hover": { bgcolor: "transparent", cursor: "default" },
          }}
        >
          <Button component={Link} to="/notifications" sx={{ px: 0 }}>
            عرض كل الإشعارات
          </Button>
        </MenuItem>
      </Menu>
    </>
  );
}
