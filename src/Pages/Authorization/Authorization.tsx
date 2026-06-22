import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomTable from "@/Components/CustomTable/CustomTable";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import { getRolesService } from "@/services/authorization";
import { Button } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function Authorization() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getRolesService({
        page: currentPage,
      }),
    queryKey: ["get-roles", currentPage],
  });

  return (
    <div>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الأدوار والصلاحيات" },
        ]}
      />

      <SectionTitle
        title="الأدوار والصلاحيات"
        description="تحديد الادوار و الصلاحيات للمستخدمين."
        sx={{ my: 5 }}
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            // onClick={() => setAddNewsOpen(true)}
          >
            إضافة دور
          </Button>
        }
      />

      <CustomTable
        isLoading={isLoading}
        // title="يومية الإمارة و المحافظات"
        columns={[
          { key: "id", label: "الرقم" },
          { key: "name", label: "الاسم" },
          //   {
          //     key: "actions",
          //     label: "الإجراءات",
          //     renderValue: (row) => (
          //       <IconButton onClick={() => openNews(row)}>
          //         <img src="/assets/images/icons/eye.svg" alt="" />
          //       </IconButton>
          //     ),
          //   },
        ]}
        rows={data?.data || []}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
      />
    </div>
  );
}
