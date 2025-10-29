import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Outlet, useRoutes } from "react-router-dom";
import RenderFallback from "../Components/RenderFallback";
import AuthLayout from "../Layouts/AuthLayout";
import MainLayout from "../Layouts/MainLayout/MainLayout";
import IconsPage from "../Pages/IconsPage";
import { NotFound } from "../Pages/NotFound/NotFound";
import ProtectedAuth from "./ProtectedAuth";
import ProtectedRoute from "./ProtectedRoute";

const Login = lazy(() => import("../Pages/Login/Login"));
const Chat = lazy(() => import("../Pages/Chat/Chat"));
const FAQ = lazy(() => import("../Pages/FAQ/FAQ"));
const Notes = lazy(() => import("../Pages/Notes/Notes"));
const ShareFiles = lazy(() => import("../Pages/ShareFiles/ShareFiles"));
const Evidence = lazy(() => import("../Pages/Evidence/Evidence"));
const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
const News = lazy(() => import("../Pages/News/News"));
const EmployeeProfile = lazy(
  () => import("../Pages/EmployeeProfile/EmployeeProfile")
);
const Tasks = lazy(() => import("../Pages/Tasks/Tasks"));
const Maintenance = lazy(() => import("../Pages/Maintenance/Maintenance"));
const TechnicalSupport = lazy(
  () => import("../Pages/TechnicalSupport/TechnicalSupport")
);
const EmirateRepresentativeMeeting = lazy(
  () =>
    import("../Pages/EmirateRepresentativeMeeting/EmirateRepresentativeMeeting")
);
const FacilitatingResources = lazy(
  () => import("../Pages/FacilitatingResources/FacilitatingResources")
);
const TextMessages = lazy(() => import("../Pages/TextMessages/TextMessages"));
const EmployeeVoice = lazy(
  () => import("../Pages/EmployeeVoice/EmployeeVoice")
);
const TelephoneDirectory = lazy(
  () => import("../Pages/TelephoneDirectory/TelephoneDirectory")
);
const Archive = lazy(() => import("../Pages/Archive/Archive"));
const WebExApp = lazy(() => import("../Pages/WebExApp/WebExApp"));
const CalendarMeetings = lazy(
  () => import("../Pages/CalendarMeetings/CalendarMeetings")
);
const EmirateModels = lazy(
  () => import("../Pages/EmirateModels/EmirateModels")
);
const GreetingCards = lazy(
  () => import("../Pages/GreetingCards/GreetingCards")
);
const MediaCoverage = lazy(
  () => import("../Pages/MediaCoverage/MediaCoverage")
);
const Notifications = lazy(
  () => import("../Pages/Notifications/Notifications")
);
const WorkCard = lazy(() => import("../Pages/Requests/WorkCard"));
const Vacations = lazy(() => import("../Pages/Vacations/Vacations"));
const Offers = lazy(() => import("../Pages/Offers/Offers"));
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
          path: "employee-profile",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <EmployeeProfile />
            </Suspense>
          ),
        },
        {
          path: "vacations",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Vacations />
            </Suspense>
          ),
        },
        {
          path: "maintenance",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Maintenance />
            </Suspense>
          ),
        },
        {
          path: "technical-support",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <TechnicalSupport />
            </Suspense>
          ),
        },
        {
          path: "emirateRepresentativeMeeting",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <EmirateRepresentativeMeeting />
            </Suspense>
          ),
        },
        {
          path: "text-messages",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <TextMessages />
            </Suspense>
          ),
        },
        {
          path: "tasks",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Tasks />
            </Suspense>
          ),
        },
        {
          path: "working-card",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <WorkCard />
            </Suspense>
          ),
        },
        {
          path: "facilitating-resources",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <FacilitatingResources />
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
          path: "archive",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Archive />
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
          path: "mediaCoverage",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <MediaCoverage />
            </Suspense>
          ),
        },
        {
          path: "calendarMeetings",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <CalendarMeetings />
            </Suspense>
          ),
        },
        {
          path: "emirateModels",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <EmirateModels />
            </Suspense>
          ),
        },
        {
          path: "greetingCards",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <GreetingCards />
            </Suspense>
          ),
        },
        {
          path: "evidence",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Evidence />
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
