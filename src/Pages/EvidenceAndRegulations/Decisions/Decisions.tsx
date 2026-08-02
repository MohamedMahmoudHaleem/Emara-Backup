import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import { getDepartmentsService } from "@/services/department";
import { getDecisionsService } from "@/services/regulations/decisions";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import DecisionsCharts from "./DecisionsCharts/DecisionsCharts";
import DecisionsList from "./components/DecisionsList";

export default function Decisions() {
  const [search, setSearch] = useState<string>("");
  const q = useDebounce(search);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [page, setPage] = useState<number>(1);

  const { data, isLoading } = useQuery({
    queryFn: () =>
      getDecisionsService({ page, q, filters: formatFilters(filters) }),
    queryKey: ["regulations", "decisions", page, q, filters],
  });

  const cards = useMemo(() => {
    const counts = (data as any)?.data?.counts || {};
    return [
      {
        id: 1,
        title: "إجمالي القرارات",
        icon: "/assets/images/icons/calendar.svg",
        count: counts.total ?? 0,
        iconBgColor: "#EFF8FF",
        iconColor: "#175cd3",
      },
      {
        id: 2,
        title: "المُضافة حديثًا",
        icon: "/assets/images/icons/timing.svg",
        count: counts.latest ?? 0,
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
    return (data as any)?.data?.regulations ?? [];
  }, [data]);

  return (
    <>
      <Box>
        <SectionTitle title="إدارة ومتابعة القرارات الإدارية والتنظيمية داخل الإمارة" />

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

        <DecisionsCharts />

        <Box
          sx={{ backgroundColor: "#fff", borderRadius: "16px", p: 2, mt: 4 }}
        >
          <TableTopBar
            title="الملفات"
            hasSearch
            filters={[
              {
                type: "date-range",
                label: "تاريخ الطلب",
                children: [
                  { name: "created_at_from", label: "من" },
                  { name: "created_at_to", label: "إلى" },
                ],
              },
              {
                type: "text",
                label: "اسم الملف",
                name: "title",
              },
              {
                type: "async-select",
                label: "الإدارة",
                name: "department_id",
                getOptionLabel: (option: any) => option.name,
                getOptionKey: (option: any) => option.id,
                service: getDepartmentsService,
              },
              {
                name: "is_most_used",
                label: "الأكثر استخدامًا",
                type: "checkbox",
              },
            ]}
            setFiltersValue={setFilters}
            filtersValue={filters}
            searchText={search}
            setSearchText={setSearch}
          />
          <DecisionsList items={items} isLoading={isLoading} />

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
