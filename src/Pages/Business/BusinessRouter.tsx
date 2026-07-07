import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Business = lazy(() => import("./Business"));
const TextMessages = lazy(() => import("./TextMessages/TextMessages"));
const Archive = lazy(() => import("./Archive/Archive"));

const BusinessRouter = () => {
  return useRoutes([
    { element: <Business />, index: true },
    {
      path: "text-messages",
      element: (
        <AuthorizationBoundary permissions={"text_messages.view_any"}>
          <TextMessages />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "archive",
      element: (
        <AuthorizationBoundary permissions={"archives.view_any"}>
          <Archive />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default BusinessRouter;
