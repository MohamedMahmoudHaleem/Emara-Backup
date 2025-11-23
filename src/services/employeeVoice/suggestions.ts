import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@/utils/connection/network";

const suggestionsApi = "employee-voice/suggestions";

export const getSuggestionsService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: suggestionsApi,
    query: {
      page,
      q,
      ...filters,
    },
  });
};

export const exportSuggestionsService = async (
  filters?: Record<string, any>
) => {
  return await getRequest({
    endPoint: suggestionsApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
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
