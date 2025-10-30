import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Business = lazy(() => import("./Business"));
const FacilitatingResources = lazy(
  () => import("./FacilitatingResources/FacilitatingResources")
);
const TextMessages = lazy(() => import("./TextMessages/TextMessages"));
const Archive = lazy(() => import("./Archive/Archive"));

const BusinessRouter = () => {
  return useRoutes([
    { element: <Business />, index: true },
    {
      path: "facilitating-resources",
      element: <FacilitatingResources />,
    },
    {
      path: "text-messages",
      element: <TextMessages />,
    },
    {
      path: "archive",
      element: <Archive />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default BusinessRouter;
