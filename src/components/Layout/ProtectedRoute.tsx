import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import type { Props } from "../../interfaces/Props";


export const ProtectedRoute = ({ roles, children }: Props) => {
  const { user, token } = useAuth();
  console.log("ProtectedRoute - User:", user, "Token:", token);

  if (!user) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};
