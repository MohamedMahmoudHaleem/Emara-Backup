import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DepartmentsList = lazy(() => import("./DepartmentsList/DepartmentsList"));
const ShowDepartment = lazy(() => import("./DepartmentGraph/ShowDepartment"));

const DepartmentsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <DepartmentsList />,
    },
    {
      path: ":id",
      element: <ShowDepartment />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default DepartmentsRouter;
