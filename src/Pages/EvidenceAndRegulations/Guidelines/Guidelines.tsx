import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import { getGuidelinesService } from "@/services/regulations/guidelines";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import GuidelinesCharts from "./GuidelinesCharts/GuidelinesCharts";
import GuidelinesList from "./components/GuidelinesList";

const cards = [
  {
    key: "total",
    title: "إجمالي الأدلة",
    icon: "/assets/images/icons/calendar.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3",
  },
  {
    key: "recently_added",
    title: "المُضافة حديثًا",
    icon: "/assets/images/icons/timing.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  {
    key: "most_used",
    title: "الأكثر استخدامًا",
    icon: "/assets/images/icons/check-in-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  {
    key: "downloads",
    title: "التحميلات",
    icon: "/assets/images/icons/download-file.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
];

export default function Guidelines() {
  const [page, setPage] = useState<number>(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const { data, isLoading } = useQuery({
    queryKey: ["regulations", "guidelines", page, filters],
    queryFn: () =>
      getGuidelinesService({ page, filters: formatFilters(filters) }),
  });

  const counts = data?.counts;
  const regulations = data?.data;
  const meta = data?.meta;

  return (
    <>
      <Box>
        <SectionTitle title="إدارة ومتابعة الأدلة الإرشادية داخل الإمارة" />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {cards?.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.key}>
              <CustomCard
                count={counts?.[item.key]}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
                iconColor={item?.iconColor}
                iconBgColor={item?.iconBgColor}
              />
            </Grid>
          ))}
        </Grid>

        <GuidelinesCharts />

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
      </Box>
    </>
  );
}
