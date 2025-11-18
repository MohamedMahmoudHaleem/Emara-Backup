import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Questionnaires = lazy(() => import("./Questionnaires.tsx"));
const CreateQuestionnaire = lazy(
  () => import("./CreateQuestionnaire/CreateQuestionnaire.tsx")
);
const EditQuestionnaire = lazy(
  () => import("./[id]/EditQuestionnaire/EditQuestionnaire.tsx")
);
const ViewQuestionnaire = lazy(
  () => import("./[id]/ViewQuestionnaire/ViewQuestionnaire.tsx")
);

const QuestionnairesRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <Questionnaires />,
    },
    {
      path: "create",
      element: <CreateQuestionnaire />,
    },
    {
      path: ":id",
      element: <ViewQuestionnaire />,
    },
    {
      path: ":id/edit",
      element: <EditQuestionnaire />,
    },

    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default QuestionnairesRouter;
