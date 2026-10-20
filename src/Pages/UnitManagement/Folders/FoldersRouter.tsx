import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Folders = lazy(() => import("./Folders"));

export default function FoldersRouter() {
  return useRoutes([
    {
      index: true,
      element: <Folders />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
}
