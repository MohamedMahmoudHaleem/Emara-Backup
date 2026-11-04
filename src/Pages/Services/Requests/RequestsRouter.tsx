import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const EmployeeOffering = lazy(
  () => import("./EmployeeOfferings/EmployeeOffering"),
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "offerings/:offeringId",
      element: <EmployeeOffering />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
