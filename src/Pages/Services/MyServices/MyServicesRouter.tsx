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
      element: <Vacations />,
    },
    {
      path: "tasks",
      element: <Tasks />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default MyServicesRouter;
