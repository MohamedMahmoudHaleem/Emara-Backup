import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const Folders = lazy(() => import("./Folders"));
const FolderDetails = lazy(() => import("./FolderDetails"));

export default function FoldersRouter() {
  return useRoutes([
    {
      index: true,
      element: <Folders />,
    },
    {
      path: ":folderId",
      element: <FolderDetails />,
    },
    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
}
