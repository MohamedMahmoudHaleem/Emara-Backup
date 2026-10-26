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
const foldersAPI = "files/folders";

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

export const getFolderChildrenService = async ({
  id,
  page,
  perPage = 12,
}: {
  id: number | string;
  page?: number;
  perPage?: number;
}) => {
  return await getRequest({
    endPoint: foldersAPI,
    params: `${id}/children`,
    query: { page, per_page: perPage },
  });
};

// returns all the users, the required `department_id` marks its members as `selected`
export const getFolderParticipantsService = async ({
  departmentId,
  search,
}: {
  departmentId: number | string;
  search?: string;
}) => {
  const { data } = await getRequest({
    endPoint: foldersAPI,
    params: "participants",
    query: { department_id: departmentId, search },
  });
  return data;
};

export const createFolderService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: foldersAPI,
    body: sendData,
  });
  return data;
};

// TODO: confirm the show / update endpoints

export const showNodeService = async ({ id }: { id: number | string }) => {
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

// deletes a folder, a subfolder or a file
export const deleteNodeService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: nodesAPI,
    params: id,
  });
  return data;
};

export const uploadFolderFileService = async ({
  folderId,
  sendData,
}: {
  folderId: number | string;
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: foldersAPI,
    params: `${folderId}/files`,
    body: sendData,
  });
  return data;
};

export const getNodePermissionsService = async ({
  id,
}: {
  id: number | string;
}) => {
  const { data } = await getRequest({
    endPoint: nodesAPI,
    params: `${id}/permissions`,
  });
  return data;
};

export const shareNodeService = async ({
  id,
  sendData,
}: {
  id: number | string;
  sendData: TBody;
}) => {
  const data = await putRequest({
    endPoint: nodesAPI,
    params: `${id}/share`,
    body: sendData,
  });
  return data;
};

export const downloadNodeService = async ({ id }: { id: number | string }) => {
  const data = await getRequest({
    endPoint: nodesAPI,
    params: `${id}/download`,
    options: { responseType: "blob" },
  });
  return data;
};

// the departments available in the files module
export const getFileDepartmentsService = async () => {
  const { data } = await getRequest({
    endPoint: "files/departments",
  });
  return data;
};
