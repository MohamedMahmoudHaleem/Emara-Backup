import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import WelcomeUser from "./components/WelcomeUser/WelcomeUser";

export default function DashboardLayout() {
  return (
    <>
      <WelcomeUser />
      <PerformanceOverview />
    </>
  );
}
