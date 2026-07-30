import { getSummaryService } from "@/services/dashboard";
import { useQuery } from "@tanstack/react-query";
import DashboardSummary from "./components/DashboardSummary";
import LatestRegulations from "./components/LatestRegulations";
import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import RequestsOverview from "./components/RequestsOverview/RequestsOverview";
import TopServices from "./components/TopServices/TopServices";
import WelcomeHeader from "./components/WelcomeHeader";

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryFn: getSummaryService,
    queryKey: ["get-statistics"],
  });

  return (
    <>
      <WelcomeHeader />
      <DashboardSummary counts={data?.counts} isLoading={isLoading} />

      <PerformanceOverview upcomingMeetings={data?.latest_upcoming_meeting} />

      <TopServices />

      <RequestsOverview />

      <LatestRegulations
        regulations={data?.latest_regulations}
        isLoading={isLoading}
      />
    </>
  );
}
