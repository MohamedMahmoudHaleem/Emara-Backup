import { lazy } from "react";
import { Navigate, useRoutes } from "react-router-dom";

const ReviewRequests = lazy(() => import("./ReviewRequests"));

const ReviewRequestsRouter = () => {
  return useRoutes([
    {
      index: true,
      element: (
        // <AuthorizationBoundary permissions={"departments.view_any"}>
        <ReviewRequests />
        // </AuthorizationBoundary>
      ),
    },

    // {
    //   path: "organizational-structure/*",
    //   element: (
    //     <AuthorizationBoundary permissions={"departments.view_any"}>
    //       <DepartmentsRouter />
    //     </AuthorizationBoundary>
    //   ),
    // },

    {
      path: "*",
      element: <Navigate to="/404" replace />,
    },
  ]);
};

export default ReviewRequestsRouter;
