import { SvgColor } from "@/Components/SvgColor";
import { Box, IconButton, SnackbarContent, Typography } from "@mui/material";
import { SnackbarProvider, useSnackbar } from "notistack";

import { type SnackbarKey } from "notistack";
import React from "react";

type CustomSnackbarProps = {
  id: SnackbarKey;
  title?: string;
  message: string;
  variant: "success" | "error" | "warning" | "info";
};

export const CustomSnackbar = React.forwardRef<
  HTMLDivElement,
  CustomSnackbarProps
>(function CustomSnackbar({ id, message, variant, title }, ref) {
  const { closeSnackbar } = useSnackbar();

  const variantStyle = {
    success: {
      bg: "#079455",
      icon: <img src="/assets/images/icons/check.svg" alt="" />,
      iconBg: "#ECFDF3",
      titleColor: "#067647",
    },
    error: {
      bg: "#D92D20",
      icon: (
        <SvgColor src="/assets/images/icons/complain.svg" color="#D92D20" />
      ),
      iconBg: "#FEF3F2",
      titleColor: "#067647",
    },
    warning: { bg: "#ff9800", icon: "<Warning />" },
    info: { bg: "#2196f3", icon: "<Info />" },
  }[variant] || { bg: "#333", icon: null };

  return (
    <SnackbarContent
      ref={ref}
      sx={{
        width: "100dvw",
        maxWidth: "min(90dvw, 484px)",
        backgroundColor: "#fff",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        "& .MuiSnackbarContent-action": { m: 0 },
        height: 84,
        position: "relative",
        overflow: "hidden",
        border: "1px solid #D2D6DB",
      }}
      message={
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              height: 1,
              top: 0,
              left: 0,
              backgroundColor: variantStyle.bg,
              width: "8px",
            }}
          />
          <Box
            sx={{
              backgroundColor: variantStyle.iconBg,
              width: 40,
              height: 40,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              mr: 2,
            }}
          >
            {variantStyle.icon}
          </Box>

          <Box>
            <Typography color={variantStyle.titleColor} fontWeight={600}>
              {title}
            </Typography>

            <Typography color="text.primary" variant="body2">
              {message}
            </Typography>
          </Box>
        </Box>
      }
      action={
        <IconButton
          size="small"
          onClick={() => closeSnackbar(id)}
          style={{ marginBottom: 20, width: "32px", height: "32px" }}
        >
          <img width={"11.25px"} src="/assets/images/icons/close.svg" alt="" />
        </IconButton>
      }
    />
  );
});

const CustomSnackbarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: "top", horizontal: "left" }}
      autoHideDuration={2000}
      Components={{
        success: CustomSnackbar,
        error: CustomSnackbar,
        // warning: CustomSnackbar,
        // info: CustomSnackbar,
      }}
    >
      {children}
    </SnackbarProvider>
  );
};

export default CustomSnackbarProvider;
