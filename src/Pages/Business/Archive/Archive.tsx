import { Box, Button, Grid, IconButton } from "@mui/material";
import BreadCrumbs from "../../../Components/BreadCrumbs";
import CustomCard from "../../../Components/CustomCard";
import CustomTable from "../../../Components/CustomTable/CustomTable";
import ExportAsButton from "../../../Components/ExportAsButton";
import SectionTitle from "../../../Components/SectionTitle";
import { SvgColor } from "../../../Components/SvgColor/SvgColor";
import TitleChip from "../../../Components/TitleChip";

const ArchiveData = [
  {
    id: 1,
    title: "إجمالي الملفات",
    icon: "/assets/images/icons/file.svg",
    count: 20,
  },
  {
    id: 2,
    title: "الملفات المؤرشفة",
    icon: "/assets/images/icons/archived.svg",
    count: 1,
  },
  {
    id: 3,
    title: "الملفات الغير المؤرشفة",
    icon: "/assets/images/icons/unArchive.svg",
    count: 20,
  },
];

export default function Archive() {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الأعمال", path: "/business" },
            { name: "الأرشفة" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="الأرشفة"
          description="نظام أرشفة وإدارة الوثائق والمستندات الرسمية"
          button={
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/upload.svg" />
              }
            >
              أرشفة ملف جديد
            </Button>
          }
        />
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {ArchiveData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              settings
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="الملفات"
        columns={[
          { key: "fileTitle", label: "عنوان الرسالة" },
          { key: "size", label: "نص الرسالة" },
          { key: "archivedType", label: "اسم المُرسل" },
          { key: "date", label: "تاريخ الإرسال" },
          { key: "status", label: "الحالة" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: () => (
              <>
                <IconButton onClick={() => {}}>
                  <img src="/assets/images/icons/eye.svg" alt="" />
                </IconButton>
                <IconButton onClick={() => {}}>
                  <img src="/assets/images/icons/delete.svg" alt="" />
                </IconButton>
                <IconButton onClick={() => {}}>
                  <img src="/assets/images/icons/download.svg" alt="" />
                </IconButton>
              </>
            ),
          },
        ]}
        rows={Array.from({ length: 10 }).map(() => ({
          fileTitle: "تقرير الأداء السنوي2025.PDF",
          size: "3.0MB",
          archivedType: "تقارير سنوية",
          date: "10 أكتوبر، 2025",
          status: (
            <TitleChip
              title="غير مؤرشف"
              color="#2E7D32"
              backgroundColor="#ECFDF3"
            />
          ),
        }))}
        hasPagination
        totalPagesCount={30}
        page={1}
        filters={"filters"}
        hasSearch
        buttons={
          <>
            <ExportAsButton />
          </>
        }
      />
    </Box>
  );
}
