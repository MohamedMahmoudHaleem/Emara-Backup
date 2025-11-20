import { getRequest } from "@/utils/connection/network";

const regulationsApi = "regulations";

export const getGuidelinesService = async ({
  page = 1,
  q,
  filters,
}: {
  page?: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/guidelines`,
    query: {
      page,
      q,
      filters,
    },
  });
};

export const downloadModelService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: `${regulationsApi}/guidelines`,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};

// Decisions
export const getDecisionsService = async ({
  page = 1,
  q,
}: {
  page?: number;
  q?: string;
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/decisions`,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  });
};

export const downloadDecisionService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: `${regulationsApi}/decisions`,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};

// Circulars
export const getCircularsService = async ({
  page = 1,
  q,
}: {
  page?: number;
  q?: string;
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/circulars`,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  });
};

export const downloadCircularService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: `${regulationsApi}/circulars`,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};

// Policies
export const getPoliciesService = async ({
  page = 1,
  q,
}: {
  page?: number;
  q?: string;
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/policies`,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  });
};

export const downloadPolicyService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: `${regulationsApi}/policies`,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};

// Rules
export const getRulesService = async ({
  page = 1,
  q,
}: {
  page?: number;
  q?: string;
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/rules`,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  });
};

export const downloadRuleService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: `${regulationsApi}/rules`,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
};
