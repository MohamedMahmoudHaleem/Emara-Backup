import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const OfferingsList = lazy(() => import("./OfferingsList/OfferingsList"));

const OfferingsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <OfferingsList />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default OfferingsRouter;
