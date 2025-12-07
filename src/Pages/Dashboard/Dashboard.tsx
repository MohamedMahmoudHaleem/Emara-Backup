import DashboardSummary from "./components/DashboardSummary";
import LatestRegulations from "./components/LatestRegulations";
import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import TopServices from "./components/TopServices/TopServices";
import WelcomeHeader from "./components/WelcomeHeader";

export default function Dashboard() {
  return (
    <>
      <WelcomeHeader />
      <DashboardSummary />

      <PerformanceOverview />

      <TopServices />
      <LatestRegulations />
    </>
  );
}
