import NotificationsSection from "./components/NotificationsSection/NotificationsSection";
import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import TopServices from "./components/TopServices/TopServices";
import WelcomeUser from "./components/WelcomeUser/WelcomeUser";

export default function Dashboard() {
  return (
    <>
      <WelcomeUser />
      <PerformanceOverview />
      {/* <TasksSection /> */}
      <TopServices />
      <NotificationsSection />
    </>
  );
}
