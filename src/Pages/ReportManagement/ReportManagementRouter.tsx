import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const ReportsDashboard = lazy(() => import("./Dashboard/ReportsDashboard"));

export default function ReportManagementRouter() {
  return useRoutes([
    {
      index: true,
      element: <Navigate to="dashboard" replace />,
    },
    {
      path: "dashboard",
      element: (
        <AuthorizationBoundary permissions={"manager.dashboard.view"}>
          <ReportsDashboard />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
}
