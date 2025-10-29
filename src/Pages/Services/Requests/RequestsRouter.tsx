import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RenderFallback from "../../../Components/RenderFallback";

const WorkCard = lazy(() => import("./WorkCard/WorkCard"));
const Maintenance = lazy(() => import("./Maintenance/Maintenance"));
const TechnicalSupport = lazy(
  () => import("./TechnicalSupport/TechnicalSupport")
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "work-card",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <WorkCard />
        </Suspense>
      ),
    },
    {
      path: "maintenance",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Maintenance />
        </Suspense>
      ),
    },
    {
      path: "technical-support",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <TechnicalSupport />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
