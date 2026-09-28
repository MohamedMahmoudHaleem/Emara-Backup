import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import CreateTicket from "./CreateTicket/CreateTicket";

const TicketsList = lazy(() => import("./TicketsList/TicketsList"));
const EditTicket = lazy(() => import("./EditTicket/EditTicket"));

const TicketsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <TicketsList />,
    },
    { path: "create", element: <CreateTicket /> },
    { path: ":id", element: <EditTicket /> },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default TicketsRouter;
