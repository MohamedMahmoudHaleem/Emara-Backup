import { getRequest } from "@/utils/connection/network";

const NotesApi = "notes";

export const getNotesService = async ({ page }: { page: number }) => {
  const { data, meta } = await getRequest({
    endPoint: NotesApi,
    query: { page },
  });
  return { ...data, meta };
};
