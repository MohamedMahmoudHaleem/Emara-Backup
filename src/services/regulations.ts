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

export const getGuidelineDownloadUrl = (id: number) => {
  return `${regulationsApi}/guidelines/${id}/download`
}

export const downloadGuidelineService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: `${regulationsApi}/guidelines/${id}/download`,
    // @ts-expect-error runtime config passed to network helper
    responseType: "blob",
  })
}
