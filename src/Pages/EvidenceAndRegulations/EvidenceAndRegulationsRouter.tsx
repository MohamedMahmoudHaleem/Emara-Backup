import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RenderFallback from "../../Components/RenderFallback";

const Evidence = lazy(() => import("./Evidence/Evidence"));

const EvidenceAndRegulationsRouter = () => {
  return useRoutes([
    {
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Evidence />
        </Suspense>
      ),
      index: true,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default EvidenceAndRegulationsRouter;
