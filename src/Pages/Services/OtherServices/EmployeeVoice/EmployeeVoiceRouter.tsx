import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const EmployeeVoice = lazy(() => import("./EmployeeVoice"));
const Complain = lazy(() => import("./Complain/Complain"));
const Inquiries = lazy(() => import("./Inquiries/Inquiries"));
const Suggestions = lazy(() => import("./Suggestions/Suggestions"));

const EmployeeVoiceRouter = () => {
  return useRoutes([
    { element: <EmployeeVoice />, index: true },
    {
      path: "complain",
      element: (
        <AuthorizationBoundary permissions={"complaints.view_any"}>
          <Complain />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "inquiries",
      element: (
        <AuthorizationBoundary permissions={"suggestions.view_any"}>
          <Inquiries />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "suggestions",
      element: (
        <AuthorizationBoundary permissions={"inquiries.view_any"}>
          <Suggestions />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default EmployeeVoiceRouter;
