import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const ReviewTickets = lazy(() => import("./ReviewTickets"));
const ShowTicket = lazy(() => import("./ShowTicket/ShowTicket"));

const ReviewTicketsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: (
        // <AuthorizationBoundary permissions={"departments.view_any"}>
        <ReviewTickets />
        //  </AuthorizationBoundary>
      ),
    },

    {
      path: ":ticketId",
      element: <ShowTicket />,
    },

    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default ReviewTicketsRouter;
