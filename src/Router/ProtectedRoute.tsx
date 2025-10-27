import { Navigate, useLocation } from "react-router-dom";

interface Props {
  children?: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("token");

  if (!isLoggedIn) {
    return (
      <Navigate to={"/login"} state={{ redirectUrl: location.pathname }} />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
