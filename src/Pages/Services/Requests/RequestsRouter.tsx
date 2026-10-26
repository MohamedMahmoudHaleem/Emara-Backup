import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const EmployeeTickets = lazy(() => import("./EmployeeTickets/EmployeeTickets"));

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "tickets/:ticketId",
      element: <EmployeeTickets />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
