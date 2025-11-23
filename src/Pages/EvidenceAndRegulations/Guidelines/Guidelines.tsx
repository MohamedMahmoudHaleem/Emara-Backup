import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import ExportButton from "@/Components/ExportButton";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  exportGuidelinesService,
  getGuidelinesService,
} from "@/services/regulations/guidelines";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import GuidelinesList from "./components/GuidelinesList";

export default function Guidelines() {
  const { enums } = useEnums();
  const [page, setPage] = useState<number>(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["regulations", "guidelines", page, q, filters],
    queryFn: () =>
      getGuidelinesService({ page, filters: formatFilters(filters), q }),
  });

  const cards = useMemo(() => {
    const counts = (data as any)?.data?.counts || {};
    return [
      {
        id: 1,
        title: "إجمالي الأدلة",
        icon: "/assets/images/icons/calendar.svg",
        count: counts.total ?? 0,
      },
      {
        id: 2,
        title: "المُضافة حديثًا",
        icon: "/assets/images/icons/timing.svg",
        count: counts.latest ?? 0,
      },
      {
        id: 3,
        title: "الأكثر استخدامًا",
        icon: "/assets/images/icons/clock.svg",
        count: counts.most_used ?? 0,
      },
    ];
  }, [data]);

  const items = useMemo(() => {
    return (data as any)?.data?.regulations ?? [];
  }, [data]);

  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الأدلة و اللوائح" },
              { name: "الأدلة الإرشادية" },
            ]}
          />
        </Box>

        <SectionTitle
          title="الأدلة الإرشادية"
          description="إرشادات للموظفين في أداء مهامهم لضمان الفعالية و الإلتزام"
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {cards.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <CustomCard
                count={isLoading ? undefined : item.count}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
              />
            </Grid>
          ))}
        </Grid>

        <TableTopBar
          title="الملفات"
          hasSearch
          searchText={search}
          setSearchText={setSearch}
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
              type: "select",
              label: "الإدارة",
              name: "type",
              options: enums?.regulations.type,
            },
            {
              name: "is_most_used",
              label: "الأكثر استخدامًا",
              type: "checkbox",
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
          buttons={
            <ExportButton
              service={() =>
                exportGuidelinesService({
                  ...formatFilters(filters),
                  q,
                })
              }
            />
          }
        />
        <GuidelinesList items={items} isLoading={isLoading} />

        <CustomPagination
          page={page}
          totalPages={data?.meta?.last_page}
          totalItems={data?.meta?.total}
          itemsPerPage={data?.meta?.per_page}
          onPageChange={setPage}
          isLoading={isLoading}
        />
      </Box>
    </>
  );
}
