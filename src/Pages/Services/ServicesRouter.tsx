import { lazy } from "react";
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
      element: <MyServicesRouter />,
    },
    {
      path: "requests/*",
      element: <RequestsRouter />,
    },
    {
      path: "other-services/*",
      element: <OtherServicesRouter />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default ServicesRouter;
