import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const StaticPagesList = lazy(() => import("./StaticPagesList/StaticPagesList"));
const ViewStaticPage = lazy(() => import("./ViewStaticPage/ViewStaticPage"));
const CreateStaticPage = lazy(
  () => import("./CreateStaticPage/CreateStaticPage"),
);
const EditStaticPage = lazy(() => import("./EditStaticPage/EditStaticPage"));

const StaticPagesRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <StaticPagesList />,
    },
    {
      path: "create",
      element: <CreateStaticPage />,
    },
    {
      path: ":id",
      element: <ViewStaticPage />,
    },
    {
      path: ":id/edit",
      element: <EditStaticPage />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default StaticPagesRouter;
