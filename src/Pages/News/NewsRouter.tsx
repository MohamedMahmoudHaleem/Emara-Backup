import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Emirate = lazy(() => import("./Emirate/Emirate"));
const Governorates = lazy(() => import("./Governorate/Governorate"));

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
      path: "governorate",
      element: (
        <AuthorizationBoundary
          permissions={"news_articles.governorate.view_any"}
        >
          <Governorates />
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
