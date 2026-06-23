import { oauthLoginService } from "@/services/auth";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

export default function OAuthLoginBtn() {
  const toast = useToaster();
  const { mutate: oauthLogin, isPending } = useMutation({
    mutationFn: oauthLoginService,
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
      toast.error({ msg: "فشل تسجيل الدخول" });
      console.error("Error logging in", error);
    },
  });

  return (
    <Button
      loading={isPending}
      fullWidth
      variant="contained"
      onClick={() => oauthLogin()}
      sx={{ py: 1, mt: 2 }}
    >
      تسجيل الدخول بواسطة بوابة الدخول الموحد
    </Button>
  );
}
