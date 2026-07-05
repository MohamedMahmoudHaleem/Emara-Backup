import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import ShowRole from "./ShowRole/ShowRole";

const RolesList = lazy(() => import("./RolesList/RolesList"));
const CreateRole = lazy(() => import("./CreateRole/CreateRole"));

const RolesRouter = () => {
  return useRoutes([
    {
      index: true,
      element: (
        <AuthorizationBoundary permissions={"authorization.roles.view_any"}>
          <RolesList />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "create",
      element: (
        <AuthorizationBoundary permissions={"authorization.roles.create"}>
          <CreateRole />
        </AuthorizationBoundary>
      ),
    },
    {
      path: ":id",
      element: (
        <AuthorizationBoundary permissions={"authorization.roles.view_any"}>
          <ShowRole />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RolesRouter;
