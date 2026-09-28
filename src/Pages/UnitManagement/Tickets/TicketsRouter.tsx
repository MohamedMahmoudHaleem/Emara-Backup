import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const TicketsList = lazy(() => import("./TicketsList/TicketsList"));

const TicketsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <TicketsList />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default TicketsRouter;
