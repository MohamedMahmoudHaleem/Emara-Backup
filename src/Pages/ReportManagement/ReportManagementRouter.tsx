import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const ReportsDashboard = lazy(() => import("./Dashboard/ReportsDashboard"));
const Reports = lazy(() => import("./Reports/Reports"));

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
      path: "reports",
      element: (
        <AuthorizationBoundary permissions={"manager.reports.view_any"}>
          <Reports />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
}
