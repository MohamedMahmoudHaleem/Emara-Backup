import { TSettings } from "@/types/settings.type";
import { getRequest, putRequest } from "@/utils/connection/network";

const settingsApi = "user-settings";

export const getSettingsService = async () => {
  const data = await getRequest({
    endPoint: settingsApi,
  });
  return data;
};

export const editSettingsService = async ({
  key,
  value,
}: {
  key: keyof TSettings;
  value: boolean | number;
}) => {
  const data = await putRequest({
    endPoint: settingsApi,
    body: { value },
    params: key,
  });
  return data;
};
