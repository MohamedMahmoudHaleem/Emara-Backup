import useHasPermission from "@/utils/hooks/useHasPermission";
import React, { useMemo } from "react";
import { Navigate } from "react-router-dom";

type Props = {
  children?: React.ReactNode;
  permissions: string | string[];
  isElement?: boolean;
};

export default function AuthorizationBoundary({
  children,
  permissions,
  isElement = false,
}: Props) {
  const hasPermission = useHasPermission();

  const permission = useMemo(
    () =>
      Array.isArray(permissions)
        ? permissions?.some((p) => hasPermission(p))
        : hasPermission(permissions),
    [hasPermission, permissions],
  );

  if (!permission) return isElement ? null : <Navigate to="/" />;

  return children;
}
