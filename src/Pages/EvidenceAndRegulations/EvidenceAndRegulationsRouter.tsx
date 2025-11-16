import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Evidence = lazy(() => import("./Evidence/Evidence"));
const Decisions = lazy(() => import("./Decisions/Decisions"));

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
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default EvidenceAndRegulationsRouter;
