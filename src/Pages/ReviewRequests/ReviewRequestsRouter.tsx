import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const ReviewRequests = lazy(() => import("./ReviewRequests"));
const ReviewTicketsRouter = lazy(() => import("./Tickets/ReviewTicketsRouter"));

const ReviewRequestsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: (
        // <AuthorizationBoundary permissions={"departments.view_any"}>
        <ReviewRequests />
        // </AuthorizationBoundary>
      ),
    },

    {
      path: ":ticketId/*",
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

export default ReviewRequestsRouter;
