import { SvgColor } from "@/Components/SvgColor";
import CustomInput from "@Components/CustomInput";
import {
  Box,
  Button,
  FormControlLabel,
  InputAdornment,
  Typography,
} from "@mui/material";
import { loginService } from "@services/auth";
import { useMutation } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useCallback, useState } from "react";
import { useForm, type FieldValues } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { yupResolver } from "../../../node_modules/@hookform/resolvers/yup/src/yup";
import OAuthLoginBtn from "./OAuthLoginBtn";
import CustomCheckbox from "@/Components/CustomCheckbox";

const schema = yup
  .object({
    email: yup
      .string()
      .trim()
      .email("ادخل بريد الكتروني صحيح")
      .required("البريد الالكتروني مطلوب"),
    password: yup
      .string()
      .trim()
      .min(8, "كلمة المرور لا تقل عن 8 احرف")
      .required("كلمة المرور مطلوبة"),
  })
  .required();

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToaster();

  const [showPassword, setShowPassword] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { mutate: login, isPending } = useMutation({
    mutationFn: loginService,
    onSuccess: (response) => {
      if (!response?.access_token) {
        throw new Error("No token received");
      }
      localStorage.setItem("token", response.access_token);

      navigate(location?.state?.redirectUrl || "/");
      // queryClient.invalidateQueries({ queryKey: ["showProfile"] });
    },
    onError: (error) => {
      toast.error({ msg: "فشل تسجيل الدخول" });
      console.error("Error logging in", error);
    },
  });

  const handleLogin = useCallback(
    ({ email, password }: FieldValues) => {
      login({ email, password });
    },
    [login],
  );

  return (
    <Box sx={{ maxWidth: "443px", width: 1 }}>
      <form
        onSubmit={handleSubmit(handleLogin)}
        style={{ width: "100%", height: "100%" }}
      >
        <Box display={"flex"} alignItems={"center"} gap={3} sx={{ mb: 5 }}>
          <Box
            sx={{
              backgroundColor: "#F9FAFB",
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
            }}
          >
            <img src="/assets/images/icons/login.svg" alt="" />
          </Box>

          <Box>
            <Typography variant="h5" fontWeight={700}>
              تسجيل الدخول
            </Typography>

            <Typography
              variant="h6"
              color="#384250"
              fontWeight={400}
              sx={{ mt: 1 }}
            >
              اهلًا بعودتك👋، من فضلك قم بإدخال البيانات التالية
            </Typography>
          </Box>
        </Box>

        <CustomInput
          required
          {...register("email")}
          label={"البريد الإلكتروني "}
          fullWidth
          placeholder={"البريد الإلكتروني"}
          sx={{ mb: 3 }}
          error={!!errors.email}
          helperText={errors.email?.message}
          slotProps={{
            input: {
              style: { paddingRight: 8 },
              startAdornment: (
                <InputAdornment position="end" sx={{ mr: 1 }}>
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/mail-2.svg"
                    color="#161616"
                  />
                </InputAdornment>
              ),
            },
          }}
        />

        <CustomInput
          required
          {...register("password")}
          fullWidth
          label={"كلمة المرور"}
          placeholder={"كلمة المرور"}
          type={showPassword ? "text" : "password"}
          error={!!errors.password}
          helperText={errors.password?.message}
          slotProps={{
            input: {
              style: { paddingLeft: 0, paddingRight: 8 },
              startAdornment: (
                <InputAdornment position="end" sx={{ mr: 1 }}>
                  <img src="/assets/images/icons/lock.svg" alt="" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    size="small"
                    variant="text"
                    onClick={() => setShowPassword(!showPassword)}
                    sx={{
                      backgroundColor: "#F3F4F6",
                      "&:hover": { backgroundColor: "#F3F4F6" },
                      minWidth: "52px",
                    }}
                  >
                    {showPassword ? (
                      <img src="/assets/images/icons/eye.svg" alt="" />
                    ) : (
                      <img src="/assets/images/icons/eye-off.svg" alt="" />
                    )}
                  </Button>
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
            control={<CustomCheckbox defaultChecked sx={{ p: 0, mr: 1 }} />}
            label="تذكرني"
            style={{ margin: 0 }}
          />
        </Box>

        <Button
          loading={isPending}
          fullWidth
          variant="contained"
          type="submit"
          sx={{ py: 1 }}
        >
          تسجيل الدخول
        </Button>

        <OAuthLoginBtn />
      </form>
    </Box>
  );
}
