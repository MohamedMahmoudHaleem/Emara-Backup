import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DepartmentsList = lazy(() => import("./DepartmentsList/DepartmentsList"));
const DepartmentGraph = lazy(() => import("./DepartmentGraph/DepartmentGraph"));

const DepartmentsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <DepartmentsList />,
    },
    {
      path: ":id",
      element: <DepartmentGraph />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default DepartmentsRouter;
