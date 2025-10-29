import RenderFallback from "@/Components/RenderFallback";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Outlet, useRoutes } from "react-router-dom";
import AuthLayout from "../Layouts/AuthLayout";
import MainLayout from "../Layouts/MainLayout/MainLayout";
import IconsPage from "../Pages/IconsPage";
import { NotFound } from "../Pages/NotFound/NotFound";
import ProtectedAuth from "./ProtectedAuth";
import ProtectedRoute from "./ProtectedRoute";

const Login = lazy(() => import("../Pages/Login/Login"));
const Chat = lazy(() => import("../Pages/Chat/Chat"));
const FAQ = lazy(() => import("../Pages/FAQ/FAQ"));
const Notes = lazy(() => import("../Pages/Services/OtherServices/Notes/Notes"));
const ShareFiles = lazy(
  () => import("../Pages/Services/OtherServices/ShareFiles/ShareFiles")
);
const EvidenceAndRegulationsRouter = lazy(
  () => import("../Pages/EvidenceAndRegulations/EvidenceAndRegulationsRouter")
);
const BusinessRouter = lazy(() => import("../Pages/Business/BusinessRouter"));
const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
const News = lazy(() => import("../Pages/News/News"));
const ServicesRouter = lazy(() => import("../Pages/Services/ServicesRouter"));
const EmployeeVoice = lazy(
  () => import("../Pages/Services/OtherServices/EmployeeVoice/EmployeeVoice")
);
const TelephoneDirectory = lazy(
  () =>
    import(
      "../Pages/Services/OtherServices/TelephoneDirectory/TelephoneDirectory"
    )
);
const WebExApp = lazy(
  () => import("../Pages/Services/OtherServices/WebExApp/WebExApp")
);
const Notifications = lazy(
  () => import("../Pages/Notifications/Notifications")
);
const RequestsRouter = lazy(
  () => import("../Pages/Services/Requests/RequestsRouter")
);
const Offers = lazy(
  () => import("../Pages/Services/OtherServices/Offers/Offers")
);

const MainRouter = () => {
  return useRoutes([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Suspense fallback={<RenderFallback />}>
            <MainLayout>
              <Outlet />
            </MainLayout>
          </Suspense>
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Dashboard />
            </Suspense>
          ),
        },
        {
          path: "news",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <News />
            </Suspense>
          ),
        },
        {
          path: "services/*",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <ServicesRouter />
            </Suspense>
          ),
        },
        {
          path: "requests/*",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <RequestsRouter />
            </Suspense>
          ),
        },
        {
          path: "employee-voice",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <EmployeeVoice />
            </Suspense>
          ),
        },
        {
          path: "telephone-directory",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <TelephoneDirectory />
            </Suspense>
          ),
        },
        {
          path: "WebExApp",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <WebExApp />
            </Suspense>
          ),
        },
        {
          path: "offers",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Offers />
            </Suspense>
          ),
        },
        {
          path: "icons",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <IconsPage />
            </Suspense>
          ),
        },
        {
          path: "files",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <ShareFiles />
            </Suspense>
          ),
        },
        {
          path: "evidence-regulations/*",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <EvidenceAndRegulationsRouter />
            </Suspense>
          ),
        },
        {
          path: "business/*",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <BusinessRouter />
            </Suspense>
          ),
        },
        {
          path: "notifications",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Notifications />
            </Suspense>
          ),
        },
        {
          path: "chat",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Chat />
            </Suspense>
          ),
        },
        {
          path: "notes",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Notes />
            </Suspense>
          ),
        },
        {
          path: "faq",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <FAQ />
            </Suspense>
          ),
        },
      ],
    },

    {
      path: "login",
      element: (
        <ProtectedAuth>
          <AuthLayout>
            <Suspense fallback={<RenderFallback />}>
              <Login />
            </Suspense>
          </AuthLayout>
        </ProtectedAuth>
      ),
    },
    {
      path: "404",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <NotFound />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default function Router() {
  return (
    <BrowserRouter>
      <MainRouter />
    </BrowserRouter>
  );
}
