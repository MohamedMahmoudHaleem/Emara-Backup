import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Content = lazy(() => import("./Content"));
const NewsContent = lazy(() => import("./NewsContent/NewsContent"));
const BannerContent = lazy(() => import("./BannerContent/BannerContent"));

export default function ContentRouter() {
  return useRoutes([
    {
      index: true,
      element: <Content />,
    },
    {
      path: "news-content",
      element: <NewsContent />,
    },
    {
      path: "banner-content",
      element: <BannerContent />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
}
