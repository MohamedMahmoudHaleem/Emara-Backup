import { Box, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";

import { getOffersService } from "@/services/offers";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "../../../../Components/BreadCrumbs";
import CustomCard from "../../../../Components/CustomCard";
import CustomPagination from "../../../../Components/CustomTable/CustomPagination";
import TableTopBar from "../../../../Components/CustomTable/TableTopBar";
import SectionTitle from "../../../../Components/SectionTitle";
import {
  type OfferListItem,
  type OffersIndexResponse,
  type OffersMeta,
} from "./offers.type";
import OffersCard from "./OffersCard";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";

const statisticsConfig = [
  {
    key: "total" as const,
    title: "إجمالي العروض",
    icon: "/assets/images/icons/offers.svg",
  },
  {
    key: "discount" as const,
    title: "متوسط الخصم",
    icon: "/assets/images/icons/averageOffer.svg",
  },
  {
    key: "special" as const,
    title: "العروض المميزة",
    icon: "/assets/images/icons/specialOffers.svg",
  },
];

export default function Offers() {
  const [filters, setFilters] = useState<Record<string, any>>();

  const toast = useToaster();

  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isFetching, isError } =
    useQuery<OffersIndexResponse>({
      queryFn: () => getOffersService({ page: currentPage, q }),
      queryKey: ["offers", currentPage, q],
      placeholderData: (previousData) => previousData,
    });

  const totalCount = data?.data?.counts?.total ?? 0;
  const discountCount = data?.data?.counts?.discount ?? 0;
  const specialCount = data?.data?.counts?.special ?? 0;

  const offers = (data?.data?.offers as OfferListItem[] | undefined) ?? [];
  const meta: OffersMeta = {
    current_page: data?.meta?.current_page ?? 1,
    last_page: data?.meta?.last_page ?? 1,
    total: data?.meta?.total ?? offers.length,
    per_page: data?.meta?.per_page ?? (offers.length || 1),
  };

  const cards = useMemo(
    () =>
      statisticsConfig.map((item) => {
        const value =
          item.key === "total"
            ? totalCount
            : item.key === "discount"
            ? discountCount
            : specialCount;

        return {
          ...item,
          count: value,
        };
      }),
    [totalCount, discountCount, specialCount]
  );

  useEffect(() => {
    if (!isError) {
      return;
    }

    toast.error({
      title: "حدث خطأ ما",
      msg: "تعذر تحميل العروض. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const isTableLoading = isLoading || isFetching;
  const { enums } = useEnums();
  console.log("enums", enums);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "العروض" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="العروض"
          description="استفد من العروض والخصومات الحصرية"
        />
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {cards.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.key}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading && offers.length === 0}
            />
          </Grid>
        ))}
      </Grid>
      <TableTopBar
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        title="جميع العروض"
        filters={[
          {
            type: "date-range",
            label: "تاريخ الطلب",
            children: [
              { name: "expired_at_from", label: "من" },
              { name: "expired_at_toexpired_at_to", label: "إلى" },
            ],
          },

          {
            name: "title",
            label: "مكان العرض",
            type: "text",
          },

          {
            name: "location",
            label: "الموقع",
            type: "select",
            options: enums?.users?.nationality,
          },

          {
            name: "rate",
            label: "التقييم",
            type: "rate",
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
      />
      <Grid container spacing={2}>
        {isTableLoading && offers.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Typography sx={{ textAlign: "center", py: 4 }}>
              جاري تحميل العروض...
            </Typography>
          </Grid>
        ) : offers.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Typography sx={{ textAlign: "center", py: 4 }}>
              لا توجد عروض متاحة حالياً.
            </Typography>
          </Grid>
        ) : (
          offers.map((offer) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={offer.id}>
              <OffersCard offer={offer} />
            </Grid>
          ))
        )}
      </Grid>

      <CustomPagination
        page={meta.current_page}
        totalPages={meta.last_page}
        totalItems={meta.total}
        itemsPerPage={meta.per_page}
        onPageChange={handlePageChange}
      />
    </Box>
  );
}
