import { Box, Grid, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { getOffersService } from "@/services/offers";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";

import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CustomCard from "../../../../Components/CustomCard";
import CustomPagination from "../../../../Components/CustomTable/CustomPagination";
import TableTopBar from "../../../../Components/CustomTable/TableTopBar";
import SectionTitle from "../../../../Components/SectionTitle";
import { type OffersIndexResponse } from "./offers.type";
import OffersCard from "./OffersCard";

const statisticsConfig = [
  {
    key: "total" as const,
    title: "إجمالي العروض",
    icon: "/assets/images/icons/offers.svg",
    iconBgColor: "#FEF3F2",
    iconColor: "#B42318",
  },
  {
    key: "discount" as const,
    title: "متوسط التوفير",
    icon: "/assets/images/icons/averageOffer.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  {
    key: "special" as const,
    title: "العروض المميزة",
    icon: "/assets/images/icons/specialOffers.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3",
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
      queryFn: () =>
        getOffersService({
          page: currentPage,
          q,
          filters: formatFilters(filters),
        }),
      queryKey: ["offers", currentPage, q, filters],
      placeholderData: (previousData) => previousData,
    });

  const { offers, counts, meta } = data ?? {};

  useEffect(() => {
    if (!isError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل العروض. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const isTableLoading = isLoading || isFetching;
  const { enums } = useEnums();

  return (
    <Box>

        <SectionTitle title="الاطلاع على العروض و الخصومات الحصرية" />

      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {statisticsConfig.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.key}>
            <CustomCard
              count={
                item.key === "discount"
                  ? `${counts?.[item.key] || ""}%`
                  : counts?.[item.key]
              }
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2 }}>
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
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {isTableLoading && offers?.length === 0 ? (
            <Grid size={{ xs: 12 }}>
              <Typography sx={{ textAlign: "center", py: 4 }}>
                جاري تحميل العروض...
              </Typography>
            </Grid>
          ) : offers?.length === 0 ? (
            <Grid size={{ xs: 12 }}>
              <Typography sx={{ textAlign: "center", py: 4 }}>
                لا توجد عروض متاحة حالياً.
              </Typography>
            </Grid>
          ) : (
            offers?.map((offer) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={offer.id}>
                <OffersCard offer={offer} />
              </Grid>
            ))
          )}
        </Grid>

        <CustomPagination
          page={meta?.current_page ?? 0}
          totalPages={meta?.last_page ?? 0}
          totalItems={meta?.total ?? 0}
          itemsPerPage={meta?.per_page ?? 0}
          onPageChange={handlePageChange}
        />
      </Box>
    </Box>
  );
}
