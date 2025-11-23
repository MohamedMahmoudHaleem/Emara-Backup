import { getRequest } from "@/utils/connection/network";

const offersApi = "offers";

export const getOffersService = async ({
  q,
  page,
}: {
  page: number;
  q?: string;
}) => {
  const query: Record<string, any> = { page };

  if (q) query.q = q;

  return await getRequest({
    endPoint: offersApi,
    query: { page,q },
  });
};

export const getOfferDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: `${offersApi}/${id}`,
  });
};
