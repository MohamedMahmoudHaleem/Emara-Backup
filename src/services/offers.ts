import { getRequest } from "@/utils/connection/network";

const offersApi = "offers";

export const getOffersService = async ({
  q,
  page,
  filters,
}: {
  page: number;
  q?: string;
  filters?: Record<string, any>;
}) => {
  const { data, meta } = await getRequest({
    endPoint: offersApi,
    query: { page, q, ...filters },
  });

  return { ...data, meta };
};

export const getOfferDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: offersApi,
    params: id,
  });
};
