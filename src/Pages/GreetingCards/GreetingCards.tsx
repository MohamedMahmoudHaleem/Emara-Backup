import {

  Box,
  Button,
  Grid,

} from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor";
import CustomCard from "../../Components/CustomCard";

import { useCallback, useState } from "react";
import GreetingCardsAdd from "./components/GreetingCardsAdd";
import UpcomingEvents from "./components/UpcomingEvents";
import Cards from "./components/Cards";


const workCardData = [
  {
    id: 1,
    title: "إجمالي الاجتماعات",
    icon: "/assets/images/icons/gift-card.svg",
    count: 456,
  },
  {
    id: 2,
    title: "البطاقات المُرسلة",
    icon: "/assets/images/icons/timing.svg",
    count: 20,
  },
  {
    id: 3,
    title: "البطاقات المُستلمة",
    icon: "/assets/images/icons/mailOpen.svg",
    count: 10,
  },
];
export default function GreetingCards() {
  const [newVacation, setAddNewVacation] = useState(false);
  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);

  
  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "بطاقات التهنئة" },
            ]}
          />
        </Box>

        <SectionTitle
          title="بطاقات التهنئة"
          description="إدارة المواعيد والاجتماعات الخاصة بك"
          button={
            <Button
              onClick={openAddNewVacation}
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/send.svg" />
              }
            >
              إرسال بطاقة تهنئة
            </Button>
          }
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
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
        <GreetingCardsAdd open={newVacation} onClose={closeAddNewVacation} />

        {/* --------------------------------------- */}
        <UpcomingEvents />
   <Cards />
        {/* --------------------------------------- */}
    
      </Box>
    </>
  );
}
