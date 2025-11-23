import {
  delRequest,
  getRequest,
  postRequest,
  putRequest,
  TObject,
} from "@utils/connection/network";

const questionnairesApi = "questionnaires";

export const getQuestionnairesService = async ({
  page,
  q,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const data = await getRequest({
    endPoint: questionnairesApi,
    query: { page, q, ...filters },
  });
  return data;
};

export const exportQuestionnairesService = async (
  filters?: Record<string, any>
) => {
  const data = await getRequest({
    endPoint: questionnairesApi,
    params: "export",
    options: { responseType: "blob" },
    query: filters,
  });
  return data;
};

export const createQuestionnaireService = async ({
  payload,
}: {
  payload: TObject;
}) => {
  const data = await postRequest({
    endPoint: questionnairesApi,
    body: payload,
  });
  return data;
};

export const deleteQuestionnaireService = async ({ id }: { id: number }) => {
  const data = await delRequest({ endPoint: questionnairesApi, params: id });
  return data;
};

export const getQuestionnaireDetailsService = async ({
  id,
}: {
  id: number;
}) => {
  const data = await getRequest({
    endPoint: questionnairesApi,
    params: id,
  });

  return data;
};

export const updateQuestionnaireService = async ({
  id,
  payload,
}: {
  id: number;
  payload: TObject;
}) => {
  const data = await putRequest({
    endPoint: questionnairesApi,
    params: id,
    body: payload,
  });

  return data;
};