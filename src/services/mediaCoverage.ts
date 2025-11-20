import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const mediaApi = "media-coverages";

export const getMediaCoverageService = async ({
  page,

  type,
  q,
  filters,
}: {
  page: number;
   type: "governorate" | "emirate";
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: mediaApi,
    query: { page, q, ...filters },
    // params: type,

  });
  return { ...data, meta };
};

export const exportMediaCoverageService = async () => {
  const data = await getRequest({
    endPoint: mediaApi,
    params: "export",
    options: { responseType: "blob" },
  });
  return data;
};
export const createMediaCoverageService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: mediaApi,
    body: sendData,
  });
  return data;
};

export const showMediaCoverageService = async ({ id }: { id: number }) => {
  const { data } = await getRequest({
    endPoint: mediaApi,
    params: id,
  });
  return data;
};

export const editMediaCoverageService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: mediaApi,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteMediaCoverageService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: mediaApi,
    params: id,
  });
  return data;
};
