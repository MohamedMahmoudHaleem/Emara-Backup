import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DepartmentsRouter = lazy(() => import("./Departments/DepartmentsRouter"));
const FormsRouter = lazy(() => import("./Forms/FormsRouter"));
const WorkflowRouter = lazy(() => import("./Workflow/WorkflowRouter"));
const TicketsRouter = lazy(() => import("./Tickets/TicketsRouter"));
const ContentRouter = lazy(() => import("./Content/ContentRouter"));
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
      path: "tickets/*",
      element: (
        <AuthorizationBoundary permissions={"manager.tickets.view_any"}>
          <TicketsRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "content/*",
      element: (
        <AuthorizationBoundary
          permissions={[
            "manager.news_articles.view_any",
            "manager.banners.view_any",
            "manager.regulations.guidelines.view_any",
            "manager.regulations.decisions.view_any",
            "manager.regulations.circulars.view_any",
            "manager.regulations.policies.view_any",
            "manager.regulations.rules.view_any",
            "manager.static_pages.view_any",
            "manager.faqs.view_any",
          ]}
        >
          <ContentRouter />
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
