import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const WorkflowList = lazy(() => import("./WorkflowList/WorkflowList"));

const WorkflowRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <WorkflowList />,
    },
    // {
    //   path: ":id",
    //   element: <ShowDepartment />,
    // },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default WorkflowRouter;
