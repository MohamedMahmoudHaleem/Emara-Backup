import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Emirate = lazy(() => import("./Emirate/Emirate"));
const Governorates = lazy(() => import("./Governorate/Governorate"));

const NewsRouter = () => {
  return useRoutes([
    {
      path: "emirate",
      element: <Emirate />,
    },
    {
      path: "governorate",
      element: <Governorates />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default NewsRouter;
