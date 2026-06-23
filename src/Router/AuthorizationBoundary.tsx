import useHasPermission from "@/utils/hooks/useHasPermission";
import React, { useMemo } from "react";
import { Navigate } from "react-router-dom";

type Props = {
  children?: React.ReactNode;
  permissions: string | string[];
};

export default function AuthorizationBoundary({
  children,
  permissions,
}: Props) {
  const hasPermission = useHasPermission();

  const permission = useMemo(
    () =>
      Array.isArray(permissions) ? permissions : hasPermission(permissions),
    [hasPermission, permissions],
  );

  if (!permission) return <Navigate to="/" />;

  return children;
}
