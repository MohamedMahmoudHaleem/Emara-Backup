import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Button, Grid, IconButton } from "@mui/material";

import { SvgColor } from "@/Components/SvgColor";
import CustomTable from "@/Components/CustomTable/CustomTable";
import StatusChip, { StatusType } from "@/Components/StatusChip";
import ExportAsButton from "@/Components/ExportAsButton";
import { Link } from "react-router-dom";

const countCards = {
  downloads: {
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
  },
  latest: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  most_used: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/check-circle.svg",
  },
};

export default function Questionnaires() {
  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "الإستبيانات" },
            ]}
          />
        </Box>

        <SectionTitle
          title="الإستبيانات"
          description="تابع و أضف الإستبيانات الخاصة بك"
          button={
            <Button
              component={Link}
              to="create"
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
            >
              إضافة استبيان جديد
            </Button>
          }
        />

        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {Object.entries(countCards).map(([, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
              <CustomCard
                count={Math.floor(Math.random() * 100)}
                title={item.title}
                icon={item.icon}
                settings
                isLoading={false}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
      <Box>
        <CustomTable
          title="كشف طلبات الإستبيانات"
          columns={[
            { key: "orderNum", label: "رقم الطلب" },
            { key: "orderDate", label: "تاريخ الطلب" },
            { key: "questionTitle", label: "عنوان الإستبيان" },
            { key: "status", label: "حالة الطلب" },
            {
              key: "actions",
              label: "الإجراءات",
              renderValue: () => (
                <>
                  <IconButton onClick={() => {}}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                  <IconButton onClick={() => {}}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/edit.svg"
                      color="black"
                    />
                  </IconButton>
                  <IconButton onClick={() => {}}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/delete.svg"
                      color="black"
                    />
                  </IconButton>
                </>
              ),
            },
          ]}
          rows={Array.from({ length: 10 }).map(() => ({
            orderNum: "1333",
            orderDate: "10 أكتوبر 2025",
            questionTitle: "استبيان رضا الموظفين عن بيئة العمل",
            status: (
              <StatusChip
                status={
                  ["normal", "underReview", "approved", "rejected"][
                    Math.floor(Math.random() * 4)
                  ] as StatusType
                }
              />
            ),
          }))}
          hasPagination
          totalPagesCount={2}
          page={1}
          filters={"filters"}
          hasSearch
          buttons={
            <>
              <ExportAsButton />
              <Button
                sx={{
                  bgcolor: "#0D121C",
                  color: "#fff",
                  minWidth: "fit-content",
                }}
              >
                <SvgColor
                  src="/assets/images/icons/download.svg"
                  color="#fff"
                  width={15.5}
                />
                تحميل كشف طلبات الإستبيانات
              </Button>
            </>
          }
        />
      </Box>
    </>
  );
}
