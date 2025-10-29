import RenderFallback from "@Components/RenderFallback";
import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const EmirateRepresentativeMeeting = lazy(
  () => import("./EmirateRepresentativeMeeting/EmirateRepresentativeMeeting")
);
const MediaCoverage = lazy(() => import("./MediaCoverage/MediaCoverage"));
const EmirateModels = lazy(() => import("./EmirateModels/EmirateModels"));
const GreetingCards = lazy(() => import("./GreetingCards/GreetingCards"));
const ShareFiles = lazy(() => import("./ShareFiles/ShareFiles"));
const Notes = lazy(() => import("./Notes/Notes"));
const CalendarMeetings = lazy(
  () => import("./CalendarMeetings/CalendarMeetings")
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "representative-meeting",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <EmirateRepresentativeMeeting />
        </Suspense>
      ),
    },
    {
      path: "media-coverage",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <MediaCoverage />
        </Suspense>
      ),
    },
    {
      path: "calendar-meetings",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <CalendarMeetings />
        </Suspense>
      ),
    },
    {
      path: "emirate-models",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <EmirateModels />
        </Suspense>
      ),
    },
    {
      path: "greeting-cards",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <GreetingCards />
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
      path: "notes",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <Notes />
        </Suspense>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
