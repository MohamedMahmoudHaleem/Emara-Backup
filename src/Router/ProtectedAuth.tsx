import { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface Props {
  children?: ReactNode;
}

const ProtectedAuth = ({ children }: Props) => {
  const auth = localStorage.getItem("token");

  if (auth) return <Navigate to={"/"} />;

  return <>{children}</>;
};

export default ProtectedAuth;
