import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import ExportButton from "@/Components/ExportButton";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getDepartmentsService } from "@/services/department";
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
import { useState } from "react";
import GuidelinesList from "./components/GuidelinesList";

const cards = [
  {
    key: "total",
    title: "إجمالي الأدلة",
    icon: "/assets/images/icons/calendar.svg",
  },
  {
    key: "latest",
    title: "المُضافة حديثًا",
    icon: "/assets/images/icons/timing.svg",
  },
  {
    key: "most_used",
    title: "الأكثر استخدامًا",
    icon: "/assets/images/icons/check-in-circle.svg",
  },
];

export default function Guidelines() {
  const [page, setPage] = useState<number>(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryKey: ["regulations", "guidelines", page, q, filters],
    queryFn: () =>
      getGuidelinesService({ page, filters: formatFilters(filters), q }),
  });

  const { counts, regulations, meta } = data ?? {};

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
          {cards?.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.key}>
              <CustomCard
                count={counts?.[item.key]}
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
              label: "تاريخ الإنشاء",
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
          buttons={
            <AuthorizationBoundary
              isElement
              permissions={"regulations.guidelines.export"}
            >
              <ExportButton
                service={() =>
                  exportGuidelinesService({
                    ...formatFilters(filters),
                    q,
                  })
                }
              />
            </AuthorizationBoundary>
          }
        />

        <GuidelinesList items={regulations ?? []} isLoading={isLoading} />

        <CustomPagination
          page={page}
          totalPages={meta?.last_page}
          totalItems={meta?.total}
          itemsPerPage={meta?.per_page}
          onPageChange={setPage}
          isLoading={isLoading}
        />
      </Box>
    </>
  );
}
