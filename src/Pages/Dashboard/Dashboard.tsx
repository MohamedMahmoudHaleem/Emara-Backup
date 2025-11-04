import PerformanceOverview from "./components/PerformanceOverview/PerformanceOverview";
import TopServices from "./components/TopServices/TopServices";
import WelcomeUser from "./components/WelcomeUser/WelcomeUser";
import NewlyAddedPoliciesAndDecisions from "./NewlyAddedPoliciesAndDecisions/NewlyAddedPoliciesAndDecisions";

export default function Dashboard() {
  return (
    <>
      <WelcomeUser />
      <PerformanceOverview />
      {/* <TasksSection /> */}
      <TopServices />
      <NewlyAddedPoliciesAndDecisions />
      {/* <NotificationsSection /> */}
    </>
  );
}
