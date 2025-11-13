import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  type TBody,
} from "@utils/connection/network";

const archivesApi = "archives";

export interface ArchiveCounts {
  total?: number;
  archived?: number;
  unarchived?: number;
  [key: string]: number | undefined;
}

export interface ArchiveStatus {
  label?: string;
  value?: string;
  color?: string;
  background_color?: string;
  backgroundColor?: string;
}

export interface ArchiveAttachment {
  id?: number;
  file_name?: string;
  name?: string;
  extension?: string;
  mime_type?: string;
  url?: string;
}

export interface ArchiveEntry {
  id: number | string;
  file_name?: string;
  type?: {
    label?: string;
    value?: string;
  };
  status?: ArchiveStatus;
  archived_at?: {
    timestamp?: number;
    string?: string;
    human?: string;
    date?: string;
    time?: string;
  };
  description?: string;
  attachment?: ArchiveAttachment;
  size?: {
    bytes?: number;
    kilobytes?: number;
    megabytes?: number;
    gigabytes?: number;
    human?: string;
  };
  actions?: {
    is_viewable?: boolean;
    is_deletable?: boolean;
  };
  [key: string]: unknown;
}

export interface ArchiveMeta {
  current_page?: number;
  last_page?: number;
  per_page?: number;
  total?: number;
  [key: string]: unknown;
}

export interface ArchiveListResponse {
  data?: {
    counts?: ArchiveCounts;
    archives?: ArchiveEntry[];
    [key: string]: unknown;
  };
  meta?: ArchiveMeta;
  [key: string]: unknown;
}

export interface ArchiveListQuery {
  page?: number;
  search?: string;
  perPage?: number;
  status?: string;
}
// ------------------------------ requests ---------------------------------- //
export const getArchivesService = async (
  { page = 1, search, perPage, status }: ArchiveListQuery = { page: 1 }
) => {
  const data: ArchiveListResponse = await getRequest({
    endPoint: archivesApi,
    query: {
      page,
      search,
      per_page: perPage,
      status,
    },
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

//  this will work after boda creating it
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
