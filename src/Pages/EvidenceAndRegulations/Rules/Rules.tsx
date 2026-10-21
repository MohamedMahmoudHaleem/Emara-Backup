import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import { getRulesService } from "@/services/regulations/rules";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import RulesCharts from "./RulesCharts/RulesCharts";
import RulesList from "./components/RulesList";

export default function Rules() {
  const [filters, setFilters] = useState<Record<string, any>>();
  const [page, setPage] = useState<number>(1);
  const { data, isLoading } = useQuery({
    queryFn: () =>
      getRulesService({ page, filters: formatFilters(filters) }),
    queryKey: ["regulations", "rules", page, filters],
  });

  const cards = useMemo(() => {
    const counts = (data as any)?.counts || {};
    return [
      {
        id: 1,
        title: "إجمالي القواعد",
        icon: "/assets/images/icons/calendar.svg",
        count: counts.total ?? 0,
        iconBgColor: "#EFF8FF",
        iconColor: "#175cd3",
      },
      {
        id: 2,
        title: "المُضافة حديثًا",
        icon: "/assets/images/icons/timing.svg",
        count: counts.recently_added ?? 0,
        iconBgColor: "#FFFAEB",
        iconColor: "#b54708",
      },
      {
        id: 3,
        title: "الأكثر استخدامًا",
        icon: "/assets/images/icons/check-in-circle.svg",
        count: counts.most_used ?? 0,
        iconBgColor: "#ECFDF3",
        iconColor: "#067647",
      },
      {
        id: 4,
        title: "التحميلات",
        icon: "/assets/images/icons/download-file.svg",
        count: counts.downloads ?? 0,
        iconBgColor: "#F9FAFB",
        iconColor: "#161616",
      },
    ];
  }, [data]);

  const items = useMemo(() => {
    return (data as any)?.data ?? [];
  }, [data]);

  return (
    <>
      <Box>
        <SectionTitle title="إدارة ومتابعة القواعد داخل الإمارة" />

        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {cards.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
              <CustomCard
                count={isLoading ? undefined : item.count}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
                iconColor={item?.iconColor}
                iconBgColor={item?.iconBgColor}
              />
            </Grid>
          ))}
        </Grid>

        <RulesCharts />

        <Box
          sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2, mt: 4 }}
        >
          <TableTopBar
            title="الملفات"
            filters={[
              {
                type: "date-range",
                label: "تاريخ النشر",
                children: [
                  { name: "published_at_from", label: "من" },
                  { name: "published_at_to", label: "إلى" },
                ],
              },
            ]}
            setFiltersValue={setFilters}
            filtersValue={filters}
          />
          <RulesList items={items} isLoading={isLoading} />

          <CustomPagination
            page={page}
            totalPages={data?.meta?.last_page}
            totalItems={data?.meta?.total}
            itemsPerPage={data?.meta?.per_page}
            onPageChange={setPage}
            isLoading={isLoading}
          />
        </Box>
      </Box>
    </>
  );
}
