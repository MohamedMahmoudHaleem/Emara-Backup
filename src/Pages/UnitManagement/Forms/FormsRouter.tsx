import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const FormsList = lazy(() => import("./FormsList/FormsList"));
// const ShowForm = lazy(() => import("./ShowForm/ShowForm"));

const FormsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: <FormsList />,
    },
    // {
    //   path: ":id",
    //   element: <ShowForm />,
    // },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default FormsRouter;
