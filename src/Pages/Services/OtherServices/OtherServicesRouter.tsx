import AuthorizationBoundary from "@/Router/AuthorizationBoundary.tsx";
import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const DeputyGovernorMeetings = lazy(
  () => import("./DeputyGovernorMeetings/DeputyGovernorMeetings"),
);
const MediaCoverage = lazy(() => import("./MediaCoverage/MediaCoverage"));
const ClinicAppointments = lazy(
  () => import("./ClinicAppointments/ClinicAppointments"),
);
const EmirateModels = lazy(() => import("./EmirateModels/EmirateModels"));
const GreetingCards = lazy(() => import("./GreetingCards/GreetingCards"));
const ShareFiles = lazy(() => import("./ShareFiles/ShareFiles"));
const Notes = lazy(() => import("./Notes/Notes"));
const EmployeeVoiceRouter = lazy(() => import("./EmployeeVoice/EmployeeVoiceRouter"));
const Offers = lazy(() => import("./Offers/Offers"));
const TelephoneDirectory = lazy(
  () => import("./TelephoneDirectory/TelephoneDirectory"),
);
const WebExApp = lazy(() => import("./WebExApp/WebExApp"));
const CalendarMeetings = lazy(
  () => import("./CalendarMeetings/CalendarMeetings"),
);
const RequestHallReservation = lazy(
  () => import("./HallReservation/HallReservation.tsx"),
);
const HospitalityRequest = lazy(
  () => import("./HospitalityRequest/HospitalityRequest"),
);
const QuestionnairesRouter = lazy(
  () => import("./Questionnaires/QuestionnairesRouter.tsx"),
);

const RequestsRouter = () => {
  return useRoutes([
    {
      path: "representative-meeting",
      element: (
        <AuthorizationBoundary
          permissions={"deputy_governor_meetings.view_any"}
        >
          <DeputyGovernorMeetings />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "clinic-appointments",
      element: (
        <AuthorizationBoundary permissions={"clinic_requests.view_any"}>
          <ClinicAppointments />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "media-coverage",
      element: (
        <AuthorizationBoundary permissions={"media_coverages.view_any"}>
          <MediaCoverage />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "calendar-meetings",
      element: (
        <AuthorizationBoundary permissions={"meetings.view_any"}>
          <CalendarMeetings />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "questionnaires/*",
      element: (
        <AuthorizationBoundary permissions={"questionnaires.view_any"}>
          <QuestionnairesRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "emirate-models",
      element: (
        <AuthorizationBoundary permissions={"emirate_forms.view_any"}>
          <EmirateModels />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "greeting-cards",
      element: (
        <AuthorizationBoundary permissions={"greeting_cards.view_any"}>
          <GreetingCards />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "files",
      element: (
        <AuthorizationBoundary permissions={"emirate_shared_files.view_any"}>
          <ShareFiles />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "notes",
      element: (
        <AuthorizationBoundary permissions={"notes.view_any"}>
          <Notes />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "employee-voice/*",
      element: (
        <AuthorizationBoundary
          permissions={[
            "complaints.view_any",
            "suggestions.view_any",
            "inquiries.view_any",
          ]}
        >
          <EmployeeVoiceRouter />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "telephone-directory",
      element: (
        <AuthorizationBoundary permissions={"contacts.view_any"}>
          <TelephoneDirectory />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "webex",
      element: (
        <AuthorizationBoundary permissions={"webex_meetings.view_any"}>
          <WebExApp />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "offers",
      element: (
        <AuthorizationBoundary permissions={"offers.view_any"}>
          <Offers />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "hall-reservation",
      element: (
        <AuthorizationBoundary
          permissions={"hall_reservation_requests.view_any"}
        >
          <RequestHallReservation />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "hospitality-request",
      element: (
        <AuthorizationBoundary permissions={"hospitality_requests.view_any"}>
          <HospitalityRequest />
        </AuthorizationBoundary>
      ),
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default RequestsRouter;
