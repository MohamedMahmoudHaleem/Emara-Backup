import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DepartmentsRouter = lazy(() => import("./Departments/DepartmentsRouter"));

const UnitManagementRouter = () => {
  return useRoutes([
    {
      path: "organizational-structure/*",
      element: (
        <AuthorizationBoundary permissions={"departments.view_any"}>
          <DepartmentsRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default UnitManagementRouter;
