import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const ReviewOfferings = lazy(() => import("./ReviewOfferings"));
const ReviewTicketsRouter = lazy(() => import("./Tickets/ReviewTicketsRouter"));

const ReviewOfferingsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: (
        // <AuthorizationBoundary permissions={"departments.view_any"}>
        <ReviewOfferings />
        // </AuthorizationBoundary>
      ),
    },

    {
      path: ":offeringId/*",
      element: (
        // <AuthorizationBoundary permissions={"departments.view_any"}>
        <ReviewTicketsRouter />
        //  </AuthorizationBoundary>
      ),
    },

    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default ReviewOfferingsRouter;
