import { AbilitiesContextProvider } from "@/Contexts/AbilitiesContext";
import { EnumsContextProvider } from "@/Contexts/EnumsContext/EnumsContext";
import Settings from "@/Pages/Settings/Settings";
import { lazy } from "react";
import { BrowserRouter, Navigate, Outlet, useRoutes } from "react-router-dom";
import AuthLayout from "../Layouts/AuthLayout";
import MainLayout from "../Layouts/MainLayout/MainLayout";
import { NotFound } from "../Pages/NotFound/NotFound";
import ProtectedAuth from "./ProtectedAuth";
import ProtectedRoute from "./ProtectedRoute";
import AuthorizationBoundary from "./AuthorizationBoundary";

const LoginCallback = lazy(() => import("../Pages/Login/LoginCallback"));
const Login = lazy(() => import("../Pages/Login/Login"));
const FAQ = lazy(() => import("../Pages/FAQ/FAQ"));
const EvidenceAndRegulationsRouter = lazy(
  () => import("../Pages/EvidenceAndRegulations/EvidenceAndRegulationsRouter"),
);
// const BusinessRouter = lazy(() => import("../Pages/Business/BusinessRouter"));
const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
const NewsRouter = lazy(() => import("../Pages/News/NewsRouter"));
const ServicesRouter = lazy(() => import("../Pages/Services/ServicesRouter"));
const Notifications = lazy(
  () => import("../Pages/Notifications/Notifications"),
);
const AuthorizationRouter = lazy(
  () => import("../Pages/Authorization/AuthorizationRouter"),
);
const UnitManagementRouter = lazy(
  () => import("../Pages/UnitManagement/UnitManagementRouter"),
);
const ReportManagementRouter = lazy(
  () => import("../Pages/ReportManagement/ReportManagementRouter"),
);
const ReviewOfferingsRouter = lazy(
  () => import("../Pages/ReviewOfferings/ReviewOfferingsRouter"),
);
const DynamicPage = lazy(
  () => import("../Pages/DynamicPages/DynamicPage"),
);

const ContentRouter = lazy(() => import("../Pages/Content/ContentRouter"));

let IconsPage: React.LazyExoticComponent<() => React.ReactElement> | undefined;
if (import.meta.env.DEV) {
  IconsPage = lazy(() => import("../Pages/IconsPage"));
}

const MainRouter = () => {
  return useRoutes([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <AbilitiesContextProvider>
            <MainLayout>
              <EnumsContextProvider>
                <Outlet />
              </EnumsContextProvider>
            </MainLayout>
          </AbilitiesContextProvider>
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <Dashboard /> },
        { path: "news/*", element: <NewsRouter /> },
        { path: "services/*", element: <ServicesRouter /> },
        ...(IconsPage ? [{ path: "icons", element: <IconsPage /> }] : []),
        {
          path: "evidence-regulations/*",
          element: <EvidenceAndRegulationsRouter />,
        },
        // { path: "business/*", element: <BusinessRouter /> },
        {
          path: "content/*",
          element: (
            <AuthorizationBoundary
              permissions={[
                "manager.news_articles.view_any",
                "manager.banners.view_any",
                "manager.regulations.guidelines.view_any",
                "manager.regulations.decisions.view_any",
                "manager.regulations.circulars.view_any",
                "manager.regulations.policies.view_any",
                "manager.regulations.rules.view_any",
                "manager.static_pages.view_any",
                "manager.faqs.view_any",
              ]}
            >
              <ContentRouter />
            </AuthorizationBoundary>
          ),
        },
        { path: "authorization/*", element: <AuthorizationRouter /> },
        { path: "unit-management/*", element: <UnitManagementRouter /> },
        { path: "report-management/*", element: <ReportManagementRouter /> },
        { path: "review-offerings/*", element: <ReviewOfferingsRouter /> },
        { path: "pages/:pageId", element: <DynamicPage /> },
        { path: "notifications", element: <Notifications /> },
        { path: "faq", element: <FAQ /> },
        { path: "settings", element: <Settings /> },
      ],
    },
    {
      path: "login",
      element: (
        <ProtectedAuth>
          <AuthLayout>
            <Login />
          </AuthLayout>
        </ProtectedAuth>
      ),
    },
    {
      path: "oauth/callback",
      element: (
        <ProtectedAuth>
          <AuthLayout>
            <LoginCallback />
          </AuthLayout>
        </ProtectedAuth>
      ),
    },
    { path: "404", element: <NotFound /> },
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
};

export default function Router() {
  return (
    <BrowserRouter>
      <MainRouter />
    </BrowserRouter>
  );
}
