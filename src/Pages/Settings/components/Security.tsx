import DeleteDialogue from "@/Components/DeleteDialogue";
import { SvgColor } from "@/Components/SvgColor";
import { Avatar, Box, Button, Chip, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const activeDevices = [
  {
    id: 1,
    name: "Windows PC - Chrome",
    location: "الدمام، المملكة العربية السعودية",
    status: "الجهاز الحالي",
    time: "الآن",
    icon: "/assets/images/icons/smart.svg",
  },
  {
    id: 2,
    name: "MacBook Pro - Safari",
    location: "الدمام، المملكة العربية السعودية",
    status: "منذ يومين",
    time: "منذ يومين",
    icon: "/assets/images/icons/smart.svg",
  },
];

export default function Security() {
  const navigate = useNavigate();
  const [logoutOpen, setOpenLogout] = useState(false);

  const openLogout = () => setOpenLogout(true);
  const closeLogout = () => setOpenLogout(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    closeLogout();
  };
  return (
    <Box>
      <DeleteDialogue
        title="تسجيل الخروج"
        subtitle="هل أنت متأكد من رغبتك في تسجيل الخروج من الحساب؟ يُمكنك تسجيل الدخول مرة أخرى في أي وقت"
        open={logoutOpen}
        close={closeLogout}
        onDelete={logout}
        icon={
          <SvgColor
            width={20}
            src="/assets/images/icons/nav/logout.svg"
            color="#B42318"
          />
        }
        btnText="تسجيل الخروج"
      />
      {/* قسم الأجهزة النشطة */}
      <Box sx={{ mb: 4 }}>
        <Typography
          component="h2"
          sx={{
            fontSize: "18px",
            color: "#161616",
            fontWeight: "700",
            mb: 1,
          }}
        >
          الأجهزة النشطة
        </Typography>
        <Typography variant="body2" sx={{ color: "#384250", mb: 2 }}>
          الأجهزة التي قمت بتسجيل الدخول منها مؤخراً
        </Typography>

        {activeDevices.map((device) => (
          <Box
            key={device.id}
            sx={{
              p: 2,
              mb: 2,
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Avatar sx={{ bgcolor: "#F9FAFB", color: "#067647" }}>
              <SvgColor width={20} color="#067647" src={device.icon} />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {device.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {device.location}
              </Typography>
              <Box sx={{ mt: 1, display: "flex", gap: ".5rem" }}>
                <Chip
                  label={device.status}
                  size="small"
                  color={
                    device.status === "الجهاز الحالي" ? "success" : "default"
                  }
                  sx={{
                    ...(device.status === "الجهاز الحالي" && {
                      bgcolor: "#e8f5e9",
                      color: "#2e7d32",
                    }),
                  }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ ml: 1 }}
                >
                  {device.time}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>

      {/* زر تسجيل الخروج */}
      <Button
        variant="outlined"
        startIcon={
          <SvgColor
            width={20}
            color="#1f1f1f"
            src="/assets/images/icons/nav/logout.svg"
          />
        }
        sx={{
          borderColor: "#e0e0e0",
          color: "#384250",
          textTransform: "none",
          fontWeight: "bold",
          bgcolor: "#F3F4F6",
        }}
        onClick={openLogout}
      >
        تسجيل الخروج
      </Button>
    </Box>
  );
}
