import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import CreateWorkflow from "./CreateWorkFlow/CreateWorkflow";

const WorkflowList = lazy(() => import("./WorkflowList/WorkflowList"));
const EditWorkFlow = lazy(() => import("./EditWorkFlow/EditWorkFlow"));

const WorkflowRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <WorkflowList />,
    },
    { path: "create", element: <CreateWorkflow /> },
    { path: ":id", element: <EditWorkFlow /> },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default WorkflowRouter;
