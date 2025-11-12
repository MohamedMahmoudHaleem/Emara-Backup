import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor";
import { Box, Button, Grid, Skeleton } from "@mui/material";

import { getGreetingCardsService } from "@/services/greetingCards";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import Cards from "./components/Cards";
import GreetingCardsAdd from "./components/GreetingCardsAdd";
import UpcomingEvents from "./components/UpcomingEvents";

export default function GreetingCards() {
  const [newVacation, setAddNewVacation] = useState(false);
  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);

  const { data: greetingDataResponse, isLoading } = useQuery({
    queryFn: async () => getGreetingCardsService({ page: 1 }),
    queryKey: ["greeting-card", 1],
  });

  const workCardData = useMemo(() => {
    const { total, sent, received } = greetingDataResponse?.data?.counts || {
      total: 0,
      sent: 0,
      received: 0,
    };
    return [
      {
        id: 1,
        title: "إجمالي الاجتماعات",
        icon: "/assets/images/icons/gift-card.svg",
        count: total,
      },
      {
        id: 2,
        title: "البطاقات المُرسلة",
        icon: "/assets/images/icons/timing.svg",
        count: sent,
      },
      {
        id: 3,
        title: "البطاقات المُستلمة",
        icon: "/assets/images/icons/mailOpen.svg",
        count: received,
      },
    ];
  }, [greetingDataResponse]);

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
                <SvgColor width={20} src="/assets/images/icons/chat/send.svg" />
              }
            >
              إرسال بطاقة تهنئة
            </Button>
          }
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={index}>
                  <Skeleton width="100%" height={300} />
                </Grid>
              ))
            : workCardData.map((item) => (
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
        <Cards
          data={greetingDataResponse?.data?.greeting_cards}
          isLoading={isLoading}
        />
        {/* --------------------------------------- */}
      </Box>
    </>
  );
}
