import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@/utils/connection/network";

const suggestionsApi = "employee-voice/suggestions";

export const getSuggestionsService = async ({
  page,
  search,
}: {
  page: number;
  search?: string;
}) => {
  return await getRequest({
    endPoint: suggestionsApi,
    query: {
      page,
      ...(search ? { q: search } : {}),
    },
  });
};

export const exportSuggestionsService = async () => {
  return await getRequest({
    endPoint: suggestionsApi,
    params: "export",
    options: { responseType: "blob" },
  });
};

export const createSuggestionService = async ({
  payload,
}: {
  payload: FormData;
}) => {
  return await postRequest({
    endPoint: suggestionsApi,
    body: payload,
  });
};

export const deleteSuggestionService = async ({ id }: { id: number }) => {
  return await delRequest({
    endPoint: suggestionsApi,
    params: id,
  });
};

export const getSuggestionDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: suggestionsApi,
    params: id,
  });
};

export const updateSuggestionService = async ({
  id,
  payload,
}: {
  id: number;
  payload: FormData;
}) => {
  return await putRequest({
    endPoint: suggestionsApi,
    params: id,
    body: payload,
  });
};
