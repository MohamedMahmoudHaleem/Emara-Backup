import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const FormsList = lazy(() => import("./FormsList/FormsList"));
const ViewForm = lazy(() => import("./ViewForm/ViewForm"));
const CreateForm = lazy(() => import("./CreateForm/CreateForm"));
const EditForm = lazy(() => import("./EditForm/EditForm"));

const FormsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <FormsList />,
    },
    {
      path: ":id",
      element: <ViewForm />,
    },
    {
      path: ":id/edit",
      element: <EditForm />,
    },
    {
      path: "create",
      element: <CreateForm />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default FormsRouter;
