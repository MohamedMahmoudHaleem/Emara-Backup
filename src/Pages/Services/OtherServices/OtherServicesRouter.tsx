import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const EmirateRepresentativeMeeting = lazy(
  () => import("./EmirateRepresentativeMeeting/EmirateRepresentativeMeeting")
);
const MediaCoverage = lazy(() => import("./MediaCoverage/MediaCoverage"));
const ClinicAppointments = lazy(
  () => import("./ClinicAppointments/ClinicAppointments")
);
const EmirateModels = lazy(() => import("./EmirateModels/EmirateModels"));
const GreetingCards = lazy(() => import("./GreetingCards/GreetingCards"));
const ShareFiles = lazy(() => import("./ShareFiles/ShareFiles"));
const Notes = lazy(() => import("./Notes/Notes"));
const EmployeeVoice = lazy(() => import("./EmployeeVoice/EmployeeVoice"));
const Offers = lazy(() => import("./Offers/Offers"));
const TelephoneDirectory = lazy(
  () => import("./TelephoneDirectory/TelephoneDirectory")
);
const WebExApp = lazy(() => import("./WebExApp/WebExApp"));
const CalendarMeetings = lazy(
  () => import("./CalendarMeetings/CalendarMeetings")
);
const RequestHallReservation = lazy(
  () => import("./RequestHallReservation/RequestHallReservation")
);
const HospitalityRequest = lazy(
  () => import("./HospitalityRequest/HospitalityRequest")
);
const Questionnaires = lazy(
  () => import("./Questionnaires/Questionnaires.tsx")
);
const CreateQuestionnaire = lazy(
  () => import("./Questionnaires/CreateQuestionnaire/CreateQuestionnaire")
);
const EditQuestionnaire = lazy(
  () => import("./Questionnaires/[id]/EditQuestionnaire/EditQuestionnaire")
);
const ViewQuestionnaire = lazy(
  () => import("./Questionnaires/[id]/ViewQuestionnaire/ViewQuestionnaire")
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "representative-meeting",
      element: <EmirateRepresentativeMeeting />,
    },
    {
      path: "clinic-appointments",
      element: <ClinicAppointments />,
    },
    {
      path: "media-coverage",
      element: <MediaCoverage />,
    },
    {
      path: "calendar-meetings",
      element: <CalendarMeetings />,
    },
    {
      path: "questionnaires",
      element: <Questionnaires />,
    },
    {
      path: "questionnaires/create",
      element: <CreateQuestionnaire />,
    },
    {
      path: "questionnaires/:id",
      element: <ViewQuestionnaire />,
    },
    {
      path: "questionnaires/:id/edit",
      element: <EditQuestionnaire />,
    },
    {
      path: "emirate-models",
      element: <EmirateModels />,
    },
    {
      path: "greeting-cards",
      element: <GreetingCards />,
    },
    {
      path: "files",
      element: <ShareFiles />,
    },
    {
      path: "notes",
      element: <Notes />,
    },
    {
      path: "employee-voice",
      element: <EmployeeVoice />,
    },
    {
      path: "telephone-directory",
      element: <TelephoneDirectory />,
    },
    {
      path: "webex",
      element: <WebExApp />,
    },
    {
      path: "offers",
      element: <Offers />,
    },
    {
      path: "hall-reservation",
      element: <RequestHallReservation />,
    },
    {
      path: "hospitality-request",
      element: <HospitalityRequest />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
