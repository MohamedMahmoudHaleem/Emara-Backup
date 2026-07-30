import type {
  ArchiveListQuery,
  ArchiveListResponse,
} from "@/Pages/Business/Archive/archive.types";
import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  type TBody,
} from "@utils/connection/network";

const archivesApi = "archives";

export const getArchivesService = async ({
  page = 1,
  perPage,
  status,
  q,
  filters,

}: ArchiveListQuery = {}) => {
  const data: ArchiveListResponse = await getRequest({
    endPoint: archivesApi,
    query: {
      page,
      per_page: perPage,
      status,
      q,
       ...filters 
    },
  });

  return data;
};

export const exportArchiveService = async (filters?: Record<string, any>) => {
  const data = await getRequest({
    endPoint: archivesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};

export const showArchiveService = async ({ id }: { id: number | string }) => {
  const data = await getRequest({
    endPoint: archivesApi,
    params: id,
  });
  return data;
};

export const createArchiveService = async ({
  sendData,
}: {
  sendData: TBody;
}) => {
  const data = await postRequest({
    endPoint: archivesApi,
    body: sendData,
  });
  return data;
};

export const updateArchiveService = async ({
  id,
  sendData,
}: {
  id: number | string;
  sendData: TBody;
}) => {
  const data = await putRequest({
    endPoint: archivesApi,
    params: id,
    body: sendData,
  });
  return data;
};

export const deleteArchiveService = async ({ id }: { id: number | string }) => {
  const data = await delRequest({
    endPoint: archivesApi,
    params: id,
  });
  return data;
};

export const downloadArchiveService = async ({
  id,
}: {
  id: number | string;
}) => {
  const data = await getRequest({
    endPoint: archivesApi,
    params: `${id}/download`,
    options: { responseType: "blob" },
  });
  return data;
};
