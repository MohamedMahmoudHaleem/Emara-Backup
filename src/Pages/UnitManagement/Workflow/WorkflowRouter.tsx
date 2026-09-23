import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import CreateWorkflow from "./CreateWorkFlow/CreateWorkflow";

const WorkflowList = lazy(() => import("./WorkflowList/WorkflowList"));

const WorkflowRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <WorkflowList />,
    },
    // {
    //   path: ":id",
    //   element: <ShowWorkflow />,
    // },
    { path: "create", element: <CreateWorkflow /> },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default WorkflowRouter;
