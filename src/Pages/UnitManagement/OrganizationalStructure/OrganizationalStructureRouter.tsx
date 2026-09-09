import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const OrganizationalStructureList = lazy(
  () => import("./OrganizationalStructureList/OrganizationalStructureList"),
);

const OrganizationalStructureRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <OrganizationalStructureList />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default OrganizationalStructureRouter;
