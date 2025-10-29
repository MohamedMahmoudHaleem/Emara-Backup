import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RenderFallback from "../../Components/RenderFallback";

const Business = lazy(() => import("./Business"));
const FacilitatingResources = lazy(
  () => import("./FacilitatingResources/FacilitatingResources")
);
const TextMessages = lazy(() => import("./TextMessages/TextMessages"));
const Archive = lazy(() => import("./Archive/Archive"));

const BusinessRouter = () => {
  return useRoutes([
    {
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Business />
        </Suspense>
      ),
      index: true,
    },
    {
      path: "facilitating-resources",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <FacilitatingResources />
        </Suspense>
      ),
    },
    {
      path: "text-messages",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <TextMessages />
        </Suspense>
      ),
    },
    {
      path: "archive",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Archive />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default BusinessRouter;
