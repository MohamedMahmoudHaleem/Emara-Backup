import { loginCallbackService } from "@/services/auth";
import useToaster from "@/utils/hooks/useSnackbar";
import { LinearProgress } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export default function LoginCallback() {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToaster();

  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");

  const { data, error, isError } = useQuery({
    queryFn: async () =>
      code &&
      loginCallbackService({
        code,
      }),
    queryKey: ["login-callback", code],
    enabled: !!code,
  });

  useEffect(() => {
    if (isError) {
      toast.error({ msg: (error as any)?.response?.data?.message });
      localStorage.removeItem("code_verifier");
    }
    if (data) {
      localStorage.setItem("token", data?.access_token);
      localStorage.removeItem("code_verifier");
      navigate(location?.state?.redirectUrl || "/");
    }
  }, [data, location?.state?.redirectUrl, navigate, error, isError, toast]);

  return (
    <LinearProgress
      variant="indeterminate"
      sx={{ width: "100%", maxWidth: 320 }}
    />
  );
}
