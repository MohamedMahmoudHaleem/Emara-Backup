import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor";
import { Box, Button, Grid } from "@mui/material";

import TableTopBar from "@/Components/CustomTable/TableTopBar";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import { getGreetingCardsService } from "@/services/greetingCards";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import Cards from "./components/Cards";
import GreetingCardsAdd from "./components/GreetingCardsAdd";
import UpcomingEvents from "./components/UpcomingEvents";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

const greetingsCount = {
  total: {
    title: "إجمالي البطاقات ",
    icon: "/assets/images/icons/gift-card.svg",
  },
  sent: {
    title: "البطاقات المُرسلة",
    icon: "/assets/images/icons/chat/send.svg",
  },
  received: {
    title: "البطاقات المُستلمة",
    icon: "/assets/images/icons/mailOpen.svg",
  },
};

export default function GreetingCards() {
  const { enums } = useEnums();

  const [newVacation, setAddNewVacation] = useState(false);
  const [filters, setFilters] = useState<Record<string, any>>();

  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);

  const { data: greetingDataResponse, isLoading } = useQuery({
    queryFn: async () =>
      getGreetingCardsService({ page: 1, filters: formatFilters(filters) }),
    queryKey: ["get-greeting-cards", filters],
  });

  const counts = greetingDataResponse?.data?.counts || {};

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
            <AuthorizationBoundary
              isElement
              permissions={"greeting_cards.create"}
            >
              <Button
                onClick={openAddNewVacation}
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/chat/send.svg"
                  />
                }
              >
                إرسال بطاقة تهنئة
              </Button>
            </AuthorizationBoundary>
          }
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {Object.entries(greetingsCount).map(([key, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
              <CustomCard
                count={counts[key]}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
              />
            </Grid>
          ))}
        </Grid>

        <GreetingCardsAdd open={newVacation} onClose={closeAddNewVacation} />

        <UpcomingEvents />

        <TableTopBar
          title="البطاقات"
          filters={[
            {
              type: "date-range",
              label: "التاريخ",
              children: [
                { name: "created_at_from", label: "من" },
                { name: "created_at_to", label: "إلى" },
              ],
            },
            {
              name: "type",
              label: "نوع البطاقة",
              type: "select",
              options: enums?.greeting_cards?.type,
            },
            {
              name: "status",
              label: "حالة البطاقة",
              type: "select",
              options: enums?.greeting_cards?.status,
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
        />

        <Cards
          data={greetingDataResponse?.data?.greeting_cards}
          isLoading={isLoading}
        />
      </Box>
    </>
  );
}
