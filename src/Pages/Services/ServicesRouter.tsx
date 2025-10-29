import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import RenderFallback from "../../Components/RenderFallback";

const MyServicesRouter = lazy(() => import("./MyServices/MyServicesRouter"));
const RequestsRouter = lazy(() => import("./Requests/RequestsRouter"));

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
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default ServicesRouter;
