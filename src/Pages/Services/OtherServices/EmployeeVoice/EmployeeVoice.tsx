import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import CustomTabs from "@/Components/CustomTabs";
import { getEmployeeVoiceCountsService } from "@/services/employeeVoice/employeeVoice";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";

import Complains from "./components/Complain/Complain";
import Inquiries from "./components/Inquiries/Inquiries";
import Suggestions from "./components/Suggestions/Suggestions";
import useHasPermission from "@/utils/hooks/useHasPermission";

const tabs = [
  {
    label: "الشكاوي",
    content: <Complains />,
    permissionKey: "complaints.view_any",
  },
  {
    label: "الإقتراحات و المبادرات",
    content: <Suggestions />,
    permissionKey: "suggestions.view_any",
  },
  {
    label: "الإستفسارات",
    content: <Inquiries />,
    permissionKey: "inquiries.view_any",
  },
];

const cardsConfig = [
  {
    key: "total" as const,
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
  },
  {
    key: "complaints" as const,
    title: "شكوى",
    icon: "/assets/images/icons/complain.svg",
  },
  {
    key: "suggestions" as const,
    title: "اقتراح و مبادرة",
    icon: "/assets/images/icons/idea.svg",
  },
  {
    key: "inquiries" as const,
    title: "استفسار",
    icon: "/assets/images/icons/nav/question.svg",
  },
];

type EmployeeVoiceCountsResponse = {
  counts: {
    total: number;
    complaints: number;
    suggestions: number;
    inquiries: number;
  };
};

export default function EmployeeVoice() {
  const toast = useToaster();
  const hasPermission = useHasPermission();

  const { data, isLoading, isError } = useQuery<EmployeeVoiceCountsResponse>({
    queryKey: ["employee-voice-counts"],
    queryFn: getEmployeeVoiceCountsService,
  });

  useEffect(() => {
    if (!isError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل إحصائيات صوت الموظف.",
    });
  }, [isError, toast]);

  const cards = cardsConfig.map((card) => ({
    ...card,
    count: data?.counts?.[card.key] ?? 0,
  }));

  return (
    <div>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "صوت الموظف" },
          ]}
        />
      </Box>
      <SectionTitle
        title="صوت الموظف"
        description="شاركنا آرائك ومقترحاتك واستفساراتك لتحسين بيئة العمل "
      />
      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {cards.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.key}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTabs
        tabs={tabs?.filter((tab) => hasPermission(tab.permissionKey) !== false)}
      />
    </div>
  );
}
