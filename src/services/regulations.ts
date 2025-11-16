import { getRequest } from "@/utils/connection/network"

const regulationsApi = "regulations"

export const getGuidelinesService = async ({
  page = 1,
  q,
}: {
  page?: number
  q?: string
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/guidelines`,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  })
}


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
  page?: number
  q?: string
}) => {
  return await getRequest({
    endPoint: `${regulationsApi}/decisions`,
    query: {
      page,
      ...(q ? { q } : {}),
    },
  })
}

export const downloadDecisionService = async ({ id }: { id: number }) => {
  const data = await getRequest({
    endPoint: `${regulationsApi}/decisions`,
    params: id + "/download",
    options: { responseType: "blob" },
  });
  return data;
}
