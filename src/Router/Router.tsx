import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Outlet, useRoutes } from "react-router-dom";
import RenderFallback from "../Components/RenderFallback";
import MainLayout from "../Layouts/MainLayout/MainLayout";
import Maintenance from "../Pages/Maintenance/Maintenance";
import { NotFound } from "../Pages/NotFound/NotFound";

const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
const News = lazy(() => import("../Pages/News/News"));
const EmployeeProfile = lazy(
  () => import("../Pages/EmployeeProfile/EmployeeProfile")
);
const Tasks = lazy(() => import("../Pages/Tasks/Tasks"));
const maintenance = lazy(() => import("../Pages/Maintenance/Maintenance"));
const MainRouter = () => {
  return useRoutes([
    {
      path: "/",
      element: (
        <Suspense fallback={<RenderFallback />}>
          <MainLayout>
            <Outlet />
          </MainLayout>
        </Suspense>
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
          path: "maintenance",
          element: (
            <Suspense fallback={<RenderFallback />}>
              <Maintenance />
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
      ],
    },

    // {
    //   path: "login",
    //   element: (
    //     <ProtectedAuth>
    //       <AuthLayout title="Sign in - Wakeb Assessments">
    //         <Suspense fallback={<RenderFallback />}>
    //           <SignIn />
    //         </Suspense>
    //       </AuthLayout>
    //     </ProtectedAuth>
    //   ),
    // },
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
