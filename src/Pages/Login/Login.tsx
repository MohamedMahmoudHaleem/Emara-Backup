import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";
import CustomInput from "../../Components/CustomInput";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box sx={{ maxWidth: "443px", width: 1 }}>
      <form style={{ width: "100%", height: "100%" }}>
        <Box display={"flex"} alignItems={"center"} gap={3} sx={{ mb: 5 }}>
          <img src="/assets/images/icons/login.svg" alt="" />

          <Box>
            <Typography variant="h5" fontWeight={700}>
              تسجيل الدخول
            </Typography>

            <Typography variant="h6" fontWeight={400} sx={{ mt: 1 }}>
              اهلًا بعودتك👋، من فضلك قم بإدخال البيانات التالية
            </Typography>
          </Box>
        </Box>

        <CustomInput
          label={"البريد الإلكتروني "}
          fullWidth
          placeholder={"البريد الإلكتروني"}
          sx={{ mb: 3 }}
        />

        <CustomInput
          fullWidth
          label={"كلمة المرور"}
          placeholder={"كلمة المرور"}
          type={showPassword ? "text" : "password"}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <img src="/assets/images/icons/eye.svg" alt="" />
                    ) : (
                      <img src="/assets/images/icons/eye.svg" alt="" />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          sx={{ mb: 3, mt: 2 }}
        >
          <FormControlLabel
            control={<Checkbox defaultChecked sx={{ p: 0, ml: 1 }} />}
            label="تذكرني"
            style={{ margin: 0 }}
          />

          <Typography
            variant="subtitle2"
            component={Link}
            to={"/forgotPassword"}
            sx={{
              display: "block",
              fontWeight: "normal",
              textDecoration: "none",
              color: "primary.main",
            }}
          >
            هل نسيت كلمة المرور؟
          </Typography>
        </Box>

        <Button fullWidth variant="contained" type="submit" sx={{ py: 1 }}>
          تسجيل الدخول
        </Button>
      </form>
    </Box>
  );
}
