import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const OrganizationalStructureRouter = lazy(
  () => import("./OrganizationalStructure/OrganizationalStructureRouter"),
);

const UnitManagementRouter = () => {
  return useRoutes([
    {
      path: "organizational-structure/*",
      element: <OrganizationalStructureRouter />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default UnitManagementRouter;
