import { getRequest } from "@/utils/connection/network";

const documentsApi = "attachments/employment-documents";

export const getDocumentsService = async () => {
  const data = await getRequest({
    endPoint: documentsApi,
  });
  return data;
};
