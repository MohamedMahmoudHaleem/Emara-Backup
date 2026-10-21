import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Emirate = lazy(() => import("./Emirate/Emirate"));

const NewsRouter = () => {
  return useRoutes([
    {
      path: "emirate",
      element: (
        <AuthorizationBoundary permissions={"employee.news_articles.view_any"}>
          <Emirate />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default NewsRouter;
