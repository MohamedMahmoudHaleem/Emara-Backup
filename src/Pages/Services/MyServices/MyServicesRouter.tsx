import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RenderFallback from "../../../Components/RenderFallback";

const EmployeeProfile = lazy(() => import("./EmployeeProfile/EmployeeProfile"));
const Vacations = lazy(() => import("./Vacations/Vacations"));
const Tasks = lazy(() => import("./Tasks/Tasks"));

const MyServicesRouter = () => {
  return useRoutes([
    {
      path: "employee-profile",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <EmployeeProfile />
        </Suspense>
      ),
    },
    {
      path: "vacations",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Vacations />
        </Suspense>
      ),
    },
    {
      path: "tasks",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Tasks />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default MyServicesRouter;
