import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TBody,
} from "@/utils/connection/network";

const NotesApi = "notes";

export const getNotesService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  filters?: Record<string, any>;
  q?: string;
}) => {
  const { data, meta } = await getRequest({
    endPoint: NotesApi,
    query: { page, ...(q ? { q } : {}), ...filters },
  });
  return { ...data, meta };
};
export const showNoteService = async ({ id }: { id: number }) => {
  const data = await getRequest({ endPoint: NotesApi, params: id });
  return data;
};
export const createNoteService = async ({ sendData }: { sendData: TBody }) => {
  const data = await postRequest({
    endPoint: NotesApi,
    body: sendData,
  });
  return data;
};
export const editNoteService = async ({
  sendData,
  id,
}: {
  sendData: TBody;
  id: number;
}) => {
  const data = await putRequest({
    endPoint: NotesApi,
    body: sendData,
    params: id,
  });
  return data;
};
export const deleteNoteService = async ({ id }: { id: number }) => {
  const data = await delRequest({
    endPoint: NotesApi,
    params: id,
  });
  return data;
};
