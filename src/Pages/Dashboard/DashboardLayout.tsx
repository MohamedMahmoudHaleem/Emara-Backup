import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import TasksSection from "./components/TasksSection/TasksSection";
import WelcomeUser from "./components/WelcomeUser/WelcomeUser";

export default function DashboardLayout() {
  return (
    <>
      <WelcomeUser />
      <PerformanceOverview />
      <TasksSection />
    </>
  );
}
