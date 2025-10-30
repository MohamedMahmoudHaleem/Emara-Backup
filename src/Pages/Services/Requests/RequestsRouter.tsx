import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const WorkCard = lazy(() => import("./WorkCard/WorkCard"));
const Maintenance = lazy(() => import("./Maintenance/Maintenance"));
const TechnicalSupport = lazy(
  () => import("./TechnicalSupport/TechnicalSupport")
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "work-card",
      element: <WorkCard />,
    },
    {
      path: "maintenance",
      element: <Maintenance />,
    },
    {
      path: "technical-support",
      element: <TechnicalSupport />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
