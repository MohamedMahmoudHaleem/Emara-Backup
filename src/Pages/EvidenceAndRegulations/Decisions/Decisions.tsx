import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import ExportButton from "@/Components/ExportButton";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getDepartmentsService } from "@/services/department";
import {
  exportDecisionsService,
  getDecisionsService,
} from "@/services/regulations/decisions";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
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
        icon: "/assets/images/icons/check-in-circle.svg",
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
              { name: "الأنظمة واللوائح" },
              { name: "القرارات" },
            ]}
          />
        </Box>

        <SectionTitle
          title="القرارات"
          description="القرارات الإدارية والتنظيمية المعتمدة من الجهات المختصة داخل الإمارة"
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
          buttons={
            <AuthorizationBoundary
              isElement
              permissions={"regulations.decisions.export"}
            >
              <ExportButton
                service={() =>
                  exportDecisionsService({
                    ...formatFilters(filters),
                    q,
                  })
                }
              />
            </AuthorizationBoundary>
          }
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
    </>
  );
}
