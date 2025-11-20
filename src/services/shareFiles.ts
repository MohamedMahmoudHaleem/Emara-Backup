import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const shareFilesApi = "emirate-shared-files";

export const getShareFilesService = async ({
  page,
  search,
  q,
}: {
  page: number;
  search?: string;
  q?: string;
}) => {
  const data = await getRequest({
    endPoint: shareFilesApi,
    query: {
      page,
       q, 
      ...(search ? { q: search } : {}),
    },
  });
  return data;
};

export const createShareFileService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: shareFilesApi,
    body: sendData,
  });
  return data;
};

export const deleteShareFileService = async ({ id }: { id: number }) => {
  const response = await delRequest({
    endPoint: shareFilesApi,
    params: id,
  });
  return response.data;
};

export const favoriteShareFileService = async ({ id }: { id: number }) => {
  const data = await putRequest({
    endPoint: shareFilesApi,
    params: `${id}/favorite`,
  });
  return data;
};

export const unfavoriteShareFileService = async ({ id }: { id: number }) => {
  const data = await putRequest({
    endPoint: shareFilesApi,
    params: `${id}/unfavorite`,
  });
  return data;
};
