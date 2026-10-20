import type {
  TNodeScope,
  TNodeSort,
} from "@/Pages/UnitManagement/Folders/folder.type";
import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const nodesAPI = "files/nodes";

export const getFoldersService = async ({
  page,
  perPage = 9,
  scope = "all",
  sort = "-created_at",
  filters,
}: {
  page?: number;
  perPage?: number;
  scope?: TNodeScope;
  sort?: TNodeSort;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: nodesAPI,
    query: { page, per_page: perPage, scope, sort, ...filters },
  });
};

// TODO: confirm the export / create / show / update / delete endpoints
export const exportFoldersService = async (filters?: Record<string, any>) => {
  const data = await getRequest({
    endPoint: nodesAPI,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};

export const createFolderService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: nodesAPI,
    body: sendData,
  });
  return data;
};

export const showFolderService = async ({ id }: { id: number | string }) => {
  const { data } = await getRequest({
    endPoint: nodesAPI,
    params: id,
  });
  return data;
};

export const editFolderService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: nodesAPI,
    body: sendData,
    params: id,
  });
  return data;
};

export const deleteFolderService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: nodesAPI,
    params: id,
  });
  return data;
};
