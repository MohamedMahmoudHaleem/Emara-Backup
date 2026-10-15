import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const RolesRouter = lazy(() => import("./Roles/RolesRouter"));
const Employees = lazy(() => import("./Employees/Employees"));
const TemporaryRoles = lazy(
  () => import("./Employees/TemporaryRoles/TemporaryRoles"),
);

const AuthorizationRouter = () => {
  return useRoutes([
    {
      path: "roles/*",
      element: (
        <AuthorizationBoundary permissions={"authorization.roles.view_any"}>
          <RolesRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "employees",
      element: (
        <AuthorizationBoundary permissions={"admin.employees.view_any"}>
          <Employees />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "employees/:employeeId/temporary-roles",
      element: (
        <AuthorizationBoundary
          permissions={"admin.employees.temporary_role_assignments.view_any"}
        >
          <TemporaryRoles />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default AuthorizationRouter;
