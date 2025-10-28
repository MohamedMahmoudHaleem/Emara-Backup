import { Box, Button, Grid, IconButton } from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CustomTable from "../../Components/CustomTable/CustomTable";
import ExportAsButton from "../../Components/ExportAsButton";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import TitleChip from "../../Components/TitleChip";

const WebExAppData = [
  {
    id: 1,
    title: "إجمالي الطلبات ",
    icon: "/assets/images/icons/files.svg",
    count: 100,
  },
  {
    id: 2,
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    count: 1,
  },
  {
    id: 3,
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    count: 20,
  },
];

export default function WebExApp() {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الأعمال" },
            { name: "خدمات أخرى" },
            { name: "تطبيق WebEx" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="تطبيق WebEx"
          description="انضم إلى الاجتماعات المرئية أو أنشئ اجتماعاً جديداً"
          button={
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
            >
              طلب رابط الاجتماع
            </Button>
          }
        />
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {WebExAppData.map((item) => (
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
        title="الرسائل"
        columns={[
          { key: "requestNum", label: "رقم الطلب" },
          { key: "orderDate ", label: "تاريخ الطلب" },
          { key: "meetingTitle", label: "عنوان الاجتماع" },
          { key: "meetingDate ", label: "تاريخ الاجتماع" },
          { key: "meetingTime ", label: "وقت الاجتماع" },
          { key: "status", label: "حالة الطلب" },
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
          requestNum: "تذكير بموعد الاجتماع الشهري",
          orderDate: "10 أكتوبر، 2025",
          meetingTitle: "اجتماع متابعة المشاريع",
          meetingDate: "25 أكتوبر، 2025",
          meetingTime: "9:00 AM",
          status: (
            <TitleChip
              title="قيد المراجعة"
              color="#93370D"
              backgroundColor="#FFFAEB"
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
            <Button
              sx={{
                bgcolor: "#0D121C",
                color: "#fff",
                minWidth: "fit-content",
              }}
              startIcon={
                <SvgColor
                  src="/assets/images/icons/download.svg"
                  color="#fff"
                  width={15.5}
                />
              }
            >
              تحميل كشف طلبات الاجتماعات
            </Button>
          </>
        }
      />
    </Box>
  );
}
