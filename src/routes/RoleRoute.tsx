import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

type RoleRouteProps = {
  allowedRoles?: string[]; // if omitted -> allow any authenticated user
  children: React.ReactElement;
};

/**
 * Usage:
 * <RoleRoute allowedRoles={['admin']}>
 *   <AdminPage />
 * </RoleRoute>
 */
const RoleRoute: React.FC<RoleRouteProps> = ({ allowedRoles, children }) => {
  const { user } = useAuth();

  // not logged in -> send to login
  if (!user) return <Navigate to="/login" replace />;

  // no role restriction -> allow any authenticated user
  if (!allowedRoles || allowedRoles.length === 0) return children;

  // check if user's role is allowed
  const hasRole = allowedRoles.includes(user.role);
  if (!hasRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleRoute;
