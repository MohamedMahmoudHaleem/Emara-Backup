import { Box, Button, Typography } from "@mui/material";
import { loginService } from "@services/auth";
import { useMutation } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";

export default function Login() {
  const toast = useToaster();

  const { mutate: login, isPending } = useMutation({
    mutationFn: loginService,
    onSuccess: (data) => {
      localStorage.setItem("code_verifier", data?.code_verifier);

      const isDev = import.meta.env.MODE === "development";
      if (isDev) {
        const url = data.redirect_uri;

        const updatedUrl = url.replace(
          /redirect_uri=[^&]*/,
          `redirect_uri=${encodeURIComponent(
            "http://localhost:5173/oauth/callback",
          )}`,
        );

        window.location.href = updatedUrl;
      } else {
        window.open(data?.redirect_uri, "_self");
      }
    },
    onError: (error) => {
      toast.error({ msg: "errors:login_failed" });
      console.error("Error logging in", error);
    },
  });

  return (
    <Box sx={{ maxWidth: "443px", width: 1 }}>
      <Box display={"flex"} alignItems={"center"} gap={3} sx={{ mb: 5 }}>
        <img src="/assets/images/icons/login.svg" alt="" />

        <Box>
          <Typography variant="h5" fontWeight={700}>
            تسجيل الدخول
          </Typography>

          <Typography variant="h6" fontWeight={400} sx={{ mt: 1 }}>
            اهلًا بعودتك👋
          </Typography>
        </Box>
      </Box>

      <Button
        loading={isPending}
        fullWidth
        variant="contained"
        onClick={() => login()}
        sx={{ py: 1 }}
      >
        تسجيل الدخول
      </Button>
    </Box>
  );
}
