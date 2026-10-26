import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Content = lazy(() => import("./Content"));
const NewsContent = lazy(() => import("./NewsContent/NewsContent"));
const BannerContent = lazy(() => import("./BannerContent/BannerContent"));
const GuidelinesContent = lazy(
  () => import("./GuidelinesContent/GuidelinesContent"),
);
const DecisionsContent = lazy(
  () => import("./DecisionsContent/DecisionsContent"),
);
const CircularsContent = lazy(
  () => import("./CircularsContent/CircularsContent"),
);
const PoliciesContent = lazy(
  () => import("./PoliciesContent/PoliciesContent"),
);
const RulesContent = lazy(() => import("./RulesContent/RulesContent"));
const FAQContent = lazy(() => import("./FAQContent/FAQContent"));
const StaticPagesRouter = lazy(() => import("./StaticPages/StaticPagesRouter"));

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
      path: "guidelines-content",
      element: <GuidelinesContent />,
    },
    {
      path: "decisions-content",
      element: <DecisionsContent />,
    },
    {
      path: "circulars-content",
      element: <CircularsContent />,
    },
    {
      path: "policies-content",
      element: <PoliciesContent />,
    },
    {
      path: "rules-content",
      element: <RulesContent />,
    },
    {
      path: "faq-content",
      element: <FAQContent />,
    },
    {
      path: "static-pages/*",
      element: <StaticPagesRouter />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
}
