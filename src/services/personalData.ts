import { getRequest, putRequest, TBody } from "@/utils/connection/network";

const personalDataApi = "profile";

export const getPersonalDataService = async () => {
  const data = await getRequest({
    endPoint: personalDataApi,
  });
  return data;
};


export const editMobileNumberService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await putRequest({
    endPoint: personalDataApi,
    body: sendData,
  });
  return data;
};
