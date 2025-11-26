import { getRequest } from "@/utils/connection/network";

const offersApi = "offers";

export const getOffersService = async ({
  q,
  page,
}: {
  page: number;
  q?: string;
}) => {
  const { data, meta } = await getRequest({
    endPoint: offersApi,
    query: { page, q },
  });

  return { ...data, meta };
};

export const getOfferDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: offersApi,
    params: id,
  });
};
