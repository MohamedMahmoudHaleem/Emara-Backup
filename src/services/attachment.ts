import { getRequest } from "@/utils/connection/network";

const mediaAPI = "media";

export const downloadAttachmentService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: mediaAPI,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
