import { postRequest } from "../utils/connection/network";

const loginAPI = "login";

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
