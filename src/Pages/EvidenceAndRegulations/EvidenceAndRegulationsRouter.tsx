import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RenderFallback from "../../Components/RenderFallback";

const Evidence = lazy(() => import("./Evidence/Evidence"));

const EvidenceAndRegulationsRouter = () => {
  return useRoutes([
    {
      path: "evidence",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Evidence />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default EvidenceAndRegulationsRouter;
