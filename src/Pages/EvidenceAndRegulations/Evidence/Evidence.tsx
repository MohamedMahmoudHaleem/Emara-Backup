import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Grid } from "@mui/material";
import Evidences from "./components/Evidences";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getGuidelinesService } from "@/services/regulations";
import CustomPagination from "@/Components/CustomTable/CustomPagination";

export default function EmirateEvidences() {
  const [page, setPage] = useState<number>(1);

  const { data, isLoading } = useQuery({
    queryKey: ["regulations", "guidelines", page],
    queryFn: () => getGuidelinesService({ page }),
  });

  const cards = useMemo(() => {
    const counts = (data as any)?.data?.counts || {};
    return [
      {
        id: 1,
        title: "إجمالي الأدلة",
        icon: "/assets/images/icons/calendar.svg",
        count: counts.total ?? 0,
      },
      {
        id: 2,
        title: "المُضافة حديثًا",
        icon: "/assets/images/icons/timing.svg",
        count: counts.latest ?? 0,
      },
      {
        id: 3,
        title: "الأكثر استخدامًا",
        icon: "/assets/images/icons/clock.svg",
        count: counts.most_used ?? 0,
      },
    ];
  }, [data]);

  const items = useMemo(() => {
    return (data as any)?.data?.regulations ?? [];
  }, [data]);

  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "نماذج الإمارة" },
            ]}
          />
        </Box>

        <SectionTitle
          title="نماذج الإمارة"
          description="جميع النماذج والطلبات الرسمية المعتمدة للمعاملات"
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {cards.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <CustomCard
                count={isLoading ? undefined : item.count}
                title={item.title}
                icon={item.icon}
                settings
                isLoading={isLoading}
              />
            </Grid>
          ))}
        </Grid>

        <Evidences items={items} isLoading={isLoading} />

        <CustomPagination
          page={page}
          totalPages={data?.meta?.last_page}
          totalItems={data?.meta?.total}
          itemsPerPage={data?.meta?.per_page}
          onPageChange={setPage}
          isLoading={isLoading}
        />
      </Box>
    </>
  );
}
