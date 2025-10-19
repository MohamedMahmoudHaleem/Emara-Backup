import NotificationsSection from "./components/NotificationsSection/NotificationsSection";
import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import TasksSection from "./components/TasksSection/TasksSection";
import WelcomeUser from "./components/WelcomeUser/WelcomeUser";

export default function Dashboard() {
  return (
    <>
      <WelcomeUser />
      <PerformanceOverview />
      <TasksSection />
      <NotificationsSection />
    </>
  );
}
