import { getRequest } from "@/utils/connection/network";

const enumsAPI = "enums";

export const getEnumsService = async () => {
  const data = await getRequest({ endPoint: enumsAPI });
  return data;
};
