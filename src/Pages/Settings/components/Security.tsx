import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Avatar,
  Grid,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { SvgColor } from "@/Components/SvgColor";

export default function Security() {
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const togglePasswordVisibility = (field: "current" | "new" | "confirm") => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // بيانات الأجهزة النشطة (مثال)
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

  return (
    <Box sx={{}}>
      {/* قسم كلمة المرور */}
      <Box sx={{ mb: 4 }}>
        <Typography
          component="h1"
          sx={{
            fontSize: "18px",
            color: "#161616",
            fontWeight: "700",
            mb: 1,
          }}
        >
          كلمة المرور
        </Typography>
        <Typography variant="body2" sx={{ color: "#384250", mb: 2 }}>
          قم بتحديث كلمة المرور الخاصة بك بإنتظام
        </Typography>
        <Grid container spacing={1}>
          <Grid size={{ md: 12, lg: 6 }}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                sx={{ display: "block", mb: 0.5, fontWeight: "bold" }}
              >
                كلمة المرور الحالية *
              </Typography>
              <TextField
                fullWidth
                type={showPassword.current ? "text" : "password"}
                placeholder="**********"
                variant="outlined"
                InputProps={{
                  endAdornment: (
                    <IconButton
                      onClick={() => togglePasswordVisibility("current")}
                      size="small"
                      sx={{ p: 1 }}
                    >
                      {showPassword.current ? (
                        <img
                          src="/assets/images/icons/Eyeno.svg"
                          width={16}
                          alt=""
                        />
                      ) : (
                        <img src="/assets/images/icons/eye.svg" alt="" />
                      )}
                    </IconButton>
                  ),
                }}
              />
            </Box>
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                sx={{ display: "block", mb: 0.5, fontWeight: "bold" }}
              >
                كلمة المرور الجديدة *
              </Typography>
              <TextField
                fullWidth
                type={showPassword.new ? "text" : "password"}
                placeholder="**********"
                variant="outlined"
                InputProps={{
                  endAdornment: (
                    <IconButton
                      onClick={() => togglePasswordVisibility("new")}
                      size="small"
                      sx={{ p: 1 }}
                    >
                      {showPassword.new ? (
                        <img
                          src="/assets/images/icons/Eyeno.svg"
                          width={16}
                          alt=""
                        />
                      ) : (
                        <img src="/assets/images/icons/eye.svg" alt="" />
                      )}
                    </IconButton>
                  ),
                }}
              />
            </Box>
          </Grid>

          <Grid size={{ md: 12, lg: 6 }}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                sx={{ display: "block", mb: 0.5, fontWeight: "bold" }}
              >
                تأكيد كلمة المرور الجديدة *
              </Typography>
              <TextField
                fullWidth
                type={showPassword.confirm ? "text" : "password"}
                placeholder="**********"
                variant="outlined"
                InputProps={{
                  endAdornment: (
                    <IconButton
                      onClick={() => togglePasswordVisibility("confirm")}
                      size="small"
                      sx={{ p: 1 }}
                    >
                      {showPassword.confirm ? (
                        <img
                          src="/assets/images/icons/Eyeno.svg"
                          width={16}
                          alt=""
                        />
                      ) : (
                        <img src="/assets/images/icons/eye.svg" alt="" />
                      )}
                    </IconButton>
                  ),
                }}
              />
            </Box>
          </Grid>
        </Grid>

        {/* زر تغيير كلمة المرور */}
        <Button
          variant="contained"
          sx={{
            bgcolor: "#2E7D32",
            "&:hover": { bgcolor: "#1B5E20" },
            px: 3,
            py: 1,
            mt: 2,
          }}
        >
          تغيير كلمة المرور
        </Button>
      </Box>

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
            src="/assets/images/icons/Leading-Icon.svg"
          />
        }
        sx={{
          borderColor: "#e0e0e0",
          color: "#384250",
          textTransform: "none",
          fontWeight: "bold",
          bgcolor: "#F3F4F6",
        }}
      >
        تسجيل الخروج
      </Button>
    </Box>
  );
}
