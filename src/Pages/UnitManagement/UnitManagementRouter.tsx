import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DepartmentsRouter = lazy(() => import("./Departments/DepartmentsRouter"));

const UnitManagementRouter = () => {
  return useRoutes([
    {
      path: "organizational-structure/*",
      element: <DepartmentsRouter />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default UnitManagementRouter;
