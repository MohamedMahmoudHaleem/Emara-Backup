import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";

import { getMediaCoverageService } from "@/services/mediaCoverage";
import CustomTable from "@Components/CustomTable/CustomTable";
import ExportAsButton from "@Components/ExportAsButton";
import StatusChip from "@Components/StatusChip";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const mediaCounts = {
  total: { title: "إجمالي الطلبات", icon: "/assets/images/icons/files.svg" },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  completed: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function MediaCoverage() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getMediaCoverageService({
        page: currentPage,
      }),
    queryKey: ["get-hospitality-request", currentPage],
  });

  const { counts, media_coverages, meta } = data || {};

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "التغطية الإعلامية" },
          ]}
        />
      </Box>

      <SectionTitle
        title="التغطية الإعلامية"
        description="لمتابعة آخر الأخبار والفعاليات والتقارير الإعلامية"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/download.svg" />
            }
          >
            تحميل التقرير
          </Button>
        }
      />

      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {Object.entries(mediaCounts)?.map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={counts[key]}
              title={item.title}
              icon={item.icon}
              settings
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          justifyContent: "space-between",
          p: "0.5rem",
          width: "100%",
        }}
      ></Box>
      <Box>
        <CustomTable
          isLoading={isLoading}
          title="كشف التغطيات الإعلامية"
          columns={[
            { key: "id", label: "رقم الطلب" },
            { key: "created_at.date", label: "تاريخ الطلب" },
            { key: "coverage_at.date", label: "تاريخ التغطية الإعلامية" },
            { key: "coverage_at.time", label: "وقت التغطية الإعلامية" },
            { key: "number_of_people", label: "عدد الأشخاص" },
            {
              key: "status.value",
              label: "حالة الطلب",
              renderValue: (row) => {
                return <StatusChip status={row?.status?.value} />;
              },
            },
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
          rows={media_coverages}
          hasPagination
          totalPagesCount={meta?.last_page}
          page={currentPage}
          handlePageChange={setCurrentPage}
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
                تحميل كشف التغطيات
              </Button>
            </>
          }
        />
      </Box>
    </Box>
  );
}
