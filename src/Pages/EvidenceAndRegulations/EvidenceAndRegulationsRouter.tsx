import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Guidelines = lazy(() => import("./Guidelines/Guidelines"));
const Decisions = lazy(() => import("./Decisions/Decisions"));
const Circulars = lazy(() => import("./Circulars/Circulars"));
const Policies = lazy(() => import("./Policies/Policies"));
const Rules = lazy(() => import("./Rules/Rules"));

const EvidenceAndRegulationsRouter = () => {
  return useRoutes([
    {
      path: "evidence",
      element: (
        <AuthorizationBoundary
          permissions={"employee.regulations.guidelines.view_any"}
        >
          <Guidelines />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "decisions",
      element: (
        <AuthorizationBoundary
          permissions={"employee.regulations.decisions.view_any"}
        >
          <Decisions />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "circulars",
      element: (
        <AuthorizationBoundary
          permissions={"employee.regulations.circulars.view_any"}
        >
          <Circulars />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "policies",
      element: (
        <AuthorizationBoundary
          permissions={"employee.regulations.policies.view_any"}
        >
          <Policies />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "rules",
      element: (
        <AuthorizationBoundary
          permissions={"employee.regulations.rules.view_any"}
        >
          <Rules />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default EvidenceAndRegulationsRouter;
