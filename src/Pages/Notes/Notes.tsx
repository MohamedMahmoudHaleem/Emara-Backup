import { Button, Grid } from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomCard from "../../Components/CustomCard";
import CustomPagination from "../../Components/CustomTable/CustomPagination";
import TableTopBar from "../../Components/CustomTable/TableTopBar";
import SectionTitle from "../../Components/SectionTitle";
import NoteCard from "./NoteCard";

const workCardData = [
  {
    id: 1,
    title: "إجمالي الملاحظات",
    icon: "/assets/images/icons/note.svg",
    count: 8,
  },
  {
    id: 2,
    title: "الملاحظات المفضلة",
    icon: "/assets/images/icons/calendar.svg",
    count: 1,
  },
  {
    id: 3,
    title: "الملاحظات المثبتة",
    icon: "/assets/images/icons/reload.svg",
    count: 5,
  },
];

export default function ShareFiles() {
  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات" },
          { name: "خدمات أخرى" },
          { name: "الملاحظات" },
        ]}
      />

      <SectionTitle
        title="الملاحظات"
        description="دوّن أفكارك وملاحظاتك المهمة الخاصة بك"
        button={
          <Button
            startIcon={<img src="/assets/images/icons/plus.svg" />}
            variant="contained"
          >
            إضافة ملاحظة جديدة
          </Button>
        }
        sx={{ my: 4 }}
      />

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {workCardData.map((item) => (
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

      <TableTopBar title="جميع الملاحظات" hasSearch filters />

      <Grid container spacing={2}>
        {Array.from({ length: 9 }).map((_, index) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
            <NoteCard />
          </Grid>
        ))}
      </Grid>

      <CustomPagination
        page={1}
        totalPages={5}
        totalItems={18}
        itemsPerPage={10}
        onPageChange={() => {}}
      />
    </>
  );
}
