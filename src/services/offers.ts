import { getRequest } from "@/utils/connection/network";

const offersApi = "offers";

export const getOffersService = async ({ page, params }: { page: number, params: { q: string } }) => {
  return await getRequest({
    endPoint: offersApi,
    query: { page, ...params },
  });
};

export const getOfferDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: offersApi,
    params: id,
  });
};

