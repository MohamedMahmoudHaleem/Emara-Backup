import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

/**
 * TODO: placeholder endpoints for the static pages module. They follow the
 *       same REST shape used by the other `manager/*` content resources, but
 *       the real base path, the payload fields and the `counts` keys returned
 *       by the list endpoint have to be confirmed once the API docs arrive.
 */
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
 * TODO: placeholder upload endpoint. The response is expected to carry the
 *       url of the stored file and its id, e.g. `{ data: { id, url } }`.
 */
export const uploadStaticPageImageService = async ({ file }: { file: File }) => {
  const body = new FormData();
  body.append("file", file);

  const data = await postRequest({
    endPoint: staticPagesAPI,
    params: "images",
    body,
  });
  return data;
};

/**
 * TODO: placeholder delete endpoint, called when an image is removed from
 *       the editor so the stored file does not stay orphaned.
 */
export const deleteStaticPageImageService = async ({
  id,
}: {
  id: string | number;
}) => {
  const data = await delRequest({
    endPoint: staticPagesAPI,
    params: `images/${id}`,
  });
  return data;
};
