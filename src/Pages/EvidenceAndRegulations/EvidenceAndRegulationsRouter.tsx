import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Evidence = lazy(() => import("./Evidence/Evidence"));
const Decisions = lazy(() => import("./Decisions/Decisions"));
const Circulars = lazy(() => import("./Circulars/Circulars"));
const Policies = lazy(() => import("./Policies/Policies"));
const Rules = lazy(() => import("./Rules/Rules"));

const EvidenceAndRegulationsRouter = () => {
  return useRoutes([
    {
      path: "evidence",
      element: <Evidence />,
    },
    {
      path: "decisions",
      element: <Decisions />,
    },
    {
      path: "circulars",
      element: <Circulars />,
    },
    {
      path: "policies",
      element: <Policies />,
    },
    {
      path: "rules",
      element: <Rules />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default EvidenceAndRegulationsRouter;
