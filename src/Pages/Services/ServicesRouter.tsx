import RenderFallback from "@Components/RenderFallback";
import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const MyServicesRouter = lazy(() => import("./MyServices/MyServicesRouter"));
const RequestsRouter = lazy(() => import("./Requests/RequestsRouter"));
const OtherServicesRouter = lazy(
  () => import("./OtherServices/OtherServicesRouter")
);

const ServicesRouter = () => {
  return useRoutes([
    {
      path: "my-services/*",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <MyServicesRouter />
        </Suspense>
      ),
    },
    {
      path: "requests/*",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <RequestsRouter />
        </Suspense>
      ),
    },
    {
      path: "other-services/*",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <OtherServicesRouter />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default ServicesRouter;
