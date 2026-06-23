import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const EmployeeProfile = lazy(() => import("./EmployeeProfile/EmployeeProfile"));
const Vacations = lazy(() => import("./Vacations/Vacations"));
const Tasks = lazy(() => import("./Tasks/Tasks"));

const MyServicesRouter = () => {
  return useRoutes([
    {
      path: "employee-profile",
      element: <EmployeeProfile />,
    },
    {
      path: "vacations",
      element: (
        <AuthorizationBoundary permissions={"leaves.view_any"}>
          <Vacations />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "tasks",
      element: (
        <AuthorizationBoundary permissions={"tasks.view_any"}>
          <Tasks />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default MyServicesRouter;
