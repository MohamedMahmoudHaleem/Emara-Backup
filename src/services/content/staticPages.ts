import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const staticPagesAPI = "manager/static-pages";

export const getStaticPagesService = async ({
  page,
  filters,
}: {
  page?: number;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: staticPagesAPI,
    query: { page, ...filters },
  });
};

export const showStaticPageService = async ({
  id,
}: {
  id: number | string;
}) => {
  const data = await getRequest({
    endPoint: staticPagesAPI,
    params: id,
  });
  return data;
};

export const createStaticPageService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: staticPagesAPI,
    body: sendData,
  });
  return data;
};

export const editStaticPageService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: staticPagesAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteStaticPageService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: staticPagesAPI,
    params: id,
  });
  return data;
};

/**
 * Uploads an image or a video used inside the page content.
 * The API accepts `jpg/jpeg/png/webp/gif` and `mp4/webm/mov`, up to 4MB.
 */
export const uploadStaticPageImageService = async ({ file }: { file: File }) => {
  const body = new FormData();
  body.append("file", file);

  const data = await postRequest({
    endPoint: staticPagesAPI,
    params: "assets",
    body,
  });
  return data;
};
