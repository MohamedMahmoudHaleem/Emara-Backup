import { getRequest, postRequest } from "@utils/connection/network";

const loginAPI = "oauth";

export const loginService = async () => {
  const { data } = await getRequest({
    endPoint: loginAPI,
    params: "redirect",
  });
  return data;
};

export const loginCallbackService = async ({ code }: { code: string }) => {
  const code_verifier = await cookieStore.get("code_verifier");
  if (!code_verifier || !code) return null;

  const { data } = await postRequest({
    endPoint: loginAPI,
    params: "callback",
    body: { code_verifier: code_verifier?.value, code },
  });
  return data;
};
