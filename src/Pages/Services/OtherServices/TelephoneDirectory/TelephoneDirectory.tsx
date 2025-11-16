import { Box, Button, Grid, IconButton } from "@mui/material";
import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import TelephoneDirectoryModal from "./TelephoneDirectoryModal";
import { getTelephoneDirectoryService } from "@/services/telephoneDirectory";

import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import ExportAsButton from "@/Components/ExportAsButton";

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
  { key: "total", title: "إجمالي الموظفين", icon: "/assets/images/icons/users.svg" },
  { key: "latest_employees", title: "الموظفون المضافون مؤخرًا", icon: "/assets/images/icons/addUser.svg" },
  { key: "management", title: "إجمالي الإدارات", icon: "/assets/images/icons/nav/building.svg" },
];

export default function TelephoneDirectory() {
  const [messageOpen, setMessageOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const openMessage = useCallback(() => setMessageOpen(true), []);
  const closeMessage = useCallback(() => setMessageOpen(false), []);

  const { data, isLoading } = useQuery<TelephoneDirectoryResponse>({
    queryFn: () => getTelephoneDirectoryService({ page: currentPage }),
    queryKey: ["get-telephone-directory", currentPage],
  });

  const counts = data?.counts ?? {};
  const contacts = data?.contacts ?? [];
  const meta = data?.meta;

  const rows = contacts.map((c) => ({
    employeeName: c.employee_name,
    employeeTitle: c.job_title,
    employeeId: c.id,
    employeePhone: c.phone,
    employeeEmail: c.email,
    employeeDepartment: c.department ?? "—",
  }));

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
          <Grid size={{ xs: 12, md: 6,lg:4 }} key={item.key}>
            <CustomCard
              count={counts[item.key as keyof Counts] ?? 0}
              title={item.title}
              icon={item.icon}
              settings
            />
          </Grid>
        ))}
      </Grid>

      <CustomTable
        isLoading={isLoading}
        handlePageChange={setCurrentPage}
        title="دليل الموظفين"
        columns={[
          { key: "employeeName", label: "اسم الموظف" },
          { key: "employeeTitle", label: "المسمى الوظيفي" },
          { key: "employeeId", label: "رقم الموظف" },
          { key: "employeePhone", label: "رقم الهاتف" },
          { key: "employeeEmail", label: "البريد الإلكتروني" },
          { key: "employeeDepartment", label: "الإدارة" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) => (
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
        rows={rows}
        hasPagination
        totalPagesCount={meta?.last_page ?? 1}
        page={meta?.current_page ?? 1}
        hasSearch
        buttons={
          <>
            <ExportAsButton />
            <Button
              sx={{ bgcolor: "#0D121C", color: "#fff", minWidth: "fit-content" }}
              startIcon={<SvgColor src="/assets/images/icons/download.svg" color="#fff" width={16} />}
            >
              تحميل كشف دليل الموظفين
            </Button>
          </>
        }
      />
    </Box>
  );
}
