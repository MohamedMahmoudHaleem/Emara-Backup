import CustomCard from "@/Components/CustomCard";
import ExportMenuButton from "@/Components/ExportMenuButton";
import SectionTitle from "@/Components/SectionTitle";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  exportDashboardService,
  getDashboardSummaryService,
  IDashboardSummary,
} from "@/services/reportManagement/dashboard";
import { Box, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import DashboardCharts from "./charts/DashboardCharts";

const summaryCards: {
  key: keyof IDashboardSummary;
  title: string;
  icon: string;
  iconBgColor: string;
  iconColor: string;
}[] = [
  {
    key: "total_requests",
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3",
  },
  {
    key: "total_services",
    title: "إجمالي الخدمات",
    icon: "/assets/images/icons/smart.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  {
    key: "total_departments",
    title: "إجمالي الإدارات",
    icon: "/assets/images/icons/manage/department.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  {
    key: "total_users",
    title: "إجمالي المستخدمين",
    icon: "/assets/images/icons/users.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
];

export default function ReportsDashboard() {
  const { data, isLoading } = useQuery({
    queryFn: getDashboardSummaryService,
    queryKey: ["report-dashboard-summary"],
  });

  return (
    <Box>
      <SectionTitle
        title="إدارة ومتابعة الإحصائيات والمؤشرات"
        button={
          <AuthorizationBoundary isElement permissions="manager.dashboard.export">
            {/* the page has no overall period, the charts have their own */}
            <ExportMenuButton
              fileName="الإحصائيات والمؤشرات"
              service={(format) =>
                exportDashboardService({ format, period: "monthly" })
              }
            />
          </AuthorizationBoundary>
        }
      />

      <Grid container spacing={3} sx={{ mb: 3, flexGrow: 1 }}>
        {summaryCards.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.key}>
            <CustomCard
              count={data?.[item.key] ?? 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item.iconColor}
              iconBgColor={item.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      <DashboardCharts />
    </Box>
  );
}
