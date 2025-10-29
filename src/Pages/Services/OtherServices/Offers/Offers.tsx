import { Box, Grid } from "@mui/material";
import BreadCrumbs from "../../../../Components/BreadCrumbs";
import CustomCard from "../../../../Components/CustomCard";
import CustomPagination from "../../../../Components/CustomTable/CustomPagination";
import TableTopBar from "../../../../Components/CustomTable/TableTopBar";
import SectionTitle from "../../../../Components/SectionTitle";
import OffersCard from "./OffersCard";

const offersCardData = [
  {
    id: 1,
    title: "إجمالي العروض",
    icon: "/assets/images/icons/offers.svg",
    count: 20,
  },
  {
    id: 2,
    title: "متوسط التوفير ",
    icon: "/assets/images/icons/averageOffer.svg",
    count: 1,
  },
  {
    id: 3,
    title: "العروض المميزة",
    icon: "/assets/images/icons/specialOffers.svg",
    count: 20,
  },
];

export default function Offers() {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "العروض" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="العروض"
          description="استفد من العروض والخصومات الحصرية"
        />
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {offersCardData.map((item) => (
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
      <TableTopBar title="جميع العروض" hasSearch filters />
      <Grid container spacing={2}>
        {Array.from({ length: 9 }).map((_, index) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
            <OffersCard />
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
    </Box>
  );
}
