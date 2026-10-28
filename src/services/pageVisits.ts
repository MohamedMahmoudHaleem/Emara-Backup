import { postRequest } from "@/utils/connection/network";

const pageVisitsAPI = "page-visits";

// counts a page visit, for the most visited pages chart
export const recordPageVisitService = async (sendData: {
  page_key: string;
  page_name: string;
}) => {
  return await postRequest({ endPoint: pageVisitsAPI, body: sendData });
};
