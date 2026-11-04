import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DepartmentsRouter = lazy(() => import("./Departments/DepartmentsRouter"));
const FormsRouter = lazy(() => import("./Forms/FormsRouter"));
const WorkflowRouter = lazy(() => import("./Workflow/WorkflowRouter"));
const OfferingsRouter = lazy(() => import("./Offerings/OfferingsRouter"));
const FoldersRouter = lazy(() => import("./Folders/FoldersRouter"));

const UnitManagementRouter = () => {
  return useRoutes([
    {
      path: "organizational-structure/*",
      element: (
        <AuthorizationBoundary permissions={"departments.view_any"}>
          <DepartmentsRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "forms/*",
      element: (
        <AuthorizationBoundary permissions={"forms.view_any"}>
          <FormsRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "workflow/*",
      element: (
        <AuthorizationBoundary permissions={"workflows.view_any"}>
          <WorkflowRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "offerings/*",
      element: (
        <AuthorizationBoundary permissions={"manager.offerings.view_any"}>
          <OfferingsRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "folders/*",
      element: <FoldersRouter />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default UnitManagementRouter;
