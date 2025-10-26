import { Box, Button, Grid, IconButton } from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";

import React, { useState } from "react";
import CustomTable from "../../Components/CustomTable/CustomTable";
import ExportAsButton from "../../Components/ExportAsButton";
import StatusChip from "../../Components/StatusChip";

const workCardData = [
  {
    id: 1,
    title: "خبر و مقال",
    icon: "/assets/images/icons/news.svg",
    count: 600,
  },
  {
    id: 2,
    title: "فعالية",
    icon: "/assets/images/icons/calendar.svg",
    count: 50,
  },
  {
    id: 3,
    title: "بيان صحفي",
    icon: "/assets/images/icons/file.svg",
    count: 40,
  },
  {
    id: 4,
    title: "المشاهدات",
    icon: "/assets/images/icons/eye.svg",
    count: "1.5M",
  },
];

export default function MediaCoverage() {
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(
    null
  );

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const filterOpen = Boolean(filterAnchorEl);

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
        {workCardData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              settings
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
          title="كشف التغطيات الإعلامية"
          columns={[
            { key: "orderNum", label: "رقم الطلب" },
            { key: "orderDate", label: "تاريخ الطلب" },
            { key: "mediaCoverageDate", label: "تاريخ التغطية الإعلامية" },
            { key: "mediaCoverageTime", label: "وقت التغطية الإعلامية" },
            { key: "numOfPeople", label: "عدد الأشخاص" },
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
            mediaCoverageDate: "28 نوفمبر، 2025",
            mediaCoverageTime: "9:00 AM",
            numOfPeople: "400",
            status: <StatusChip status="normal" />,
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
                تحميل كشف التغطيات
              </Button>
            </>
          }
        />
      </Box>
    </Box>
  );
}
