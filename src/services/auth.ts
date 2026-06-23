import { getRequest, postRequest } from "@utils/connection/network";

const oauthLoginAPI = "oauth";
const loginAPI = "login";

export const oauthLoginService = async () => {
  const { data } = await getRequest({
    endPoint: oauthLoginAPI,
    params: "redirect",
  });
  return data;
};

export const loginCallbackService = async ({ code }: { code: string }) => {
  const code_verifier = localStorage.getItem("code_verifier");
  if (!code_verifier || !code) return null;

  const { data } = await postRequest({
    endPoint: oauthLoginAPI,
    params: "callback",
    body: { code_verifier: code_verifier, code },
  });
  return data;
};

export const loginService = async (body: {
  email: string;
  password: string;
}) => {
  const { data } = await postRequest({
    endPoint: loginAPI,
    body,
  });
  return data;
};
