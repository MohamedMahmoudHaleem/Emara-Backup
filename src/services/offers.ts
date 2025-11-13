import { getRequest } from "@/utils/connection/network";

const offersApi = "offers";

export const getOffersService = async ({
  page,
  params,
}: {
  page: number;
  params?: { q?: string };
}) => {
  const query: Record<string, any> = { page };

  if (params?.q) {
    query.q = params.q;
  }

  return await getRequest({
    endPoint: offersApi,
    query,
  });
};

export const getOfferDetailsService = async ({ id }: { id: number }) => {
  return await getRequest({
    endPoint: offersApi,
    params: id,
  });
};

