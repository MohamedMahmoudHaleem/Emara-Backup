import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import EmployeeTickets from "./EmployeeTickets/EmployeeTickets";

const WorkCard = lazy(() => import("./WorkCard/WorkCard"));
const Maintenance = lazy(() => import("./Maintenance/Maintenance"));
const TechnicalSupport = lazy(
  () => import("./TechnicalSupport/TechnicalSupport"),
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "work-card",
      element: (
        <AuthorizationBoundary permissions={"business_cards.view_any"}>
          <WorkCard />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "maintenance",
      element: (
        <AuthorizationBoundary permissions={"maintenance_requests.view_any"}>
          <Maintenance />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "technical-support",
      element: (
        <AuthorizationBoundary
          permissions={"technical_support_requests.view_any"}
        >
          <TechnicalSupport />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "tickets/:ticketId",
      element: (
        // <AuthorizationBoundary
        //   permissions={"technical_support_requests.view_any"}
        // >
        <EmployeeTickets />
        // </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
