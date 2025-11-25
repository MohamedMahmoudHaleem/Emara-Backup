import { Box, Grid, IconButton } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";

import {
  exportTelephoneDirectoryService,
  getTelephoneDirectoryService,
} from "@/services/telephoneDirectory";
import TelephoneDirectoryModal from "./TelephoneDirectoryModal";

import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportButton from "@/Components/ExportButton";
import SectionTitle from "@/Components/SectionTitle";
import useDebounce from "@/utils/hooks/useDebounce";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { formatFilters } from "@/utils/helpers/formatFilters";

// Types
interface Contact {
  id: string | number;
  employee_name: string;
  job_title: string;
  phone: string;
  email: string;
  department?: string;
}

interface Counts {
  total?: number;
  latest_employees?: number;
  management?: number;
}

interface Meta {
  current_page: number;
  last_page: number;
}

interface TelephoneDirectoryResponse {
  counts: Counts;
  contacts: Contact[];
  meta: Meta;
}

const workCardData = [
  {
    key: "total",
    title: "إجمالي الموظفين",
    icon: "/assets/images/icons/users.svg",
  },
  {
    key: "latest_employees",
    title: "الموظفون المضافون مؤخرًا",
    icon: "/assets/images/icons/addUser.svg",
  },
  {
    key: "management",
    title: "إجمالي الإدارات",
    icon: "/assets/images/icons/nav/building.svg",
  },
];

export default function TelephoneDirectory() {
  const [filters, setFilters] = useState<Record<string, any>>();

  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const [messageOpen, setMessageOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<
    string | number | null
  >(null);
  const [currentPage, setCurrentPage] = useState(1);

  const openMessage = useCallback(() => setMessageOpen(true), []);
  const closeMessage = useCallback(() => setMessageOpen(false), []);

  const { data, isLoading } = useQuery<TelephoneDirectoryResponse>({
    queryFn: () =>
      getTelephoneDirectoryService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-telephone-directory", currentPage, q, filters],
  });

  const counts = data?.counts ?? {};
  const contacts = data?.contacts ?? [];
  const meta = data?.meta;

  const { enums } = useEnums();
  console.log("enums..",enums);
  

  return (
    <Box>
      <TelephoneDirectoryModal
        open={messageOpen}
        onClose={closeMessage}
        employeeId={selectedEmployeeId}
      />

      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدمات أخرى" },
          { name: "دليل الهاتف" },
        ]}
      />

      <SectionTitle
        title="دليل الهاتف"
        description="اعثر على أرقام التواصل مع الإدارات والزملاء داخل الإمارة"
      />

      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {workCardData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.key}>
            <CustomCard
              count={counts[item.key as keyof Counts] ?? 0}
              title={item.title}
              icon={item.icon}
            />
          </Grid>
        ))}
      </Grid>

      <CustomTable
        filters={[
          {
            name: "employee_name",
            label: "اسم الموظف",
            type: "text",
          },

          {
            name: "job_title",
            label: "المسمى الوظيفي",
            type: "select",
            options: enums?.employee_voice?.inquiries?.type,
          },
          {
            name: "phone",
            label: "رقم الهاتف",
            type: "number",
          },
          {
            name: "email",
            label: "البريد الإلكتروني",
            type: "text",
          },
           {
            name: "management",
            label: "الإدارة",
            type: "select",
            options: enums?.employee_voice?.complaints?.type,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        searchText={search}
        setSearchText={setSearch}
        isLoading={isLoading}
        handlePageChange={setCurrentPage}
        title="دليل الموظفين"
        columns={[
          { key: "employee_name", label: "اسم الموظف" },
          { key: "job_title", label: "المسمى الوظيفي" },
          { key: "id", label: "رقم الموظف" },
          { key: "phone", label: "رقم الهاتف" },
          { key: "email", label: "البريد الإلكتروني" },
          { key: "department", label: "الإدارة" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) =>
              row?.actions?.is_viewable && (
                <IconButton
                  onClick={() => {
                    setSelectedEmployeeId(row.employeeId);
                    openMessage();
                  }}
                >
                  <img src="/assets/images/icons/eye.svg" alt="view" />
                </IconButton>
              ),
          },
        ]}
        rows={contacts}
        hasPagination
        totalPagesCount={meta?.last_page ?? 1}
        page={meta?.current_page ?? 1}
        hasSearch
        buttons={<ExportButton service={exportTelephoneDirectoryService} />}
      />
    </Box>
  );
}
