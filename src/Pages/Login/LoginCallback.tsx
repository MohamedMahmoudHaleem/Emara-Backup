import { loginCallbackService } from "@/services/auth";
import { LinearProgress } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

export default function LoginCallback() {
  const location = useLocation();
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");

  const { data } = useQuery({
    queryFn: async () =>
      code &&
      loginCallbackService({
        code,
      }),
    queryKey: ["login-callback", code],
    enabled: !!code,
  });

  useEffect(() => {
    if (data) {
      localStorage.setItem("token", data?.access_token);

      navigate(location?.state?.redirectUrl || "/");
    }
  }, [data, location?.state?.redirectUrl, navigate]);

  return (
    <LinearProgress
      variant="indeterminate"
      sx={{ width: "100%", maxWidth: 320 }}
    />
  );
}
