import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";

import CustomPagination from "@/Components/CustomTable/CustomPagination";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import { getDepartmentsService } from "@/services/department";
import { getModelsService } from "@/services/emirateModels";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import ModelCard from "./components/ModelCard";
import { IEmirateModel } from "./emirateModel.type";

const countCards = {
  total: {
    title: " إجمالي النماذج",
    icon: "/assets/images/icons/files.svg",
  },
  latest: {
    title: "المُضافة حديثًا",
    icon: "/assets/images/icons/upload.svg",
  },
  most_used: {
    title: "الأكثر استخدامًا",
    icon: "/assets/images/icons/Astar.svg",
  },
  downloads: {
    title: "عدد التحميلات",
    icon: "/assets/images/icons/download.svg",
  },
};

export default function EmirateModels() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getModelsService({
        page: currentPage,
        filters: formatFilters(filters),
        q,
      }),
    queryKey: ["get-emirate-models", currentPage, q, filters],
  });

  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "نماذج الإمارة" },
            ]}
          />
        </Box>

        <SectionTitle
          title="نماذج الإمارة"
          description="جميع النماذج والطلبات الرسمية المعتمدة للمعاملات"
        />

        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {Object.entries(countCards).map(([key, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.title}>
              <CustomCard
                count={data?.data?.counts?.[key]}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
              />
            </Grid>
          ))}
        </Grid>

        <TableTopBar
          title="النماذج"
          hasSearch
          searchText={search}
          setSearchText={setSearch}
          filters={[
            {
              type: "text",
              label: "اسم النموذج",
              name: "title",
            },
            {
              type: "date-range",
              label: "تاريخ التحديث",
              children: [
                { name: "updated_at_from", label: "من" },
                { name: "updated_at_to", label: "إلى" },
              ],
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
              type: "checkbox",
              label: "الأكثر استخدامًا",
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
        />

        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {data?.data?.emirate_forms.map((model: IEmirateModel) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={model.id}>
              <ModelCard model={model} />
            </Grid>
          ))}
        </Grid>

        <CustomPagination
          page={currentPage}
          totalPages={data?.meta?.last_page}
          totalItems={data?.meta?.total}
          itemsPerPage={12}
          onPageChange={setCurrentPage}
        />
      </Box>
    </>
  );
}
