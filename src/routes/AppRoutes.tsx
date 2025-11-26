import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "../components/Layout/ProtectedRoute";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import ManageUsers from "../pages/Admin/ManageUsers";
import Profile from "../pages/User/Profile";
import { useAuth } from "../hooks/useAuth";

export const AppRoutes = () => {
    const { user } = useAuth();
console.log("Authenticated User in Routes:", user);
  return (
    <Routes>
        <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <Login />}
        />

        <Route
            path="/"
            element={
                <ProtectedRoute roles={["user", "admin"]}>
                    <Dashboard />
                </ProtectedRoute>
            }
        />

        <Route
            path="/admin/users"
            element={
                <ProtectedRoute roles={["admin"]}>
                    <ManageUsers />
                </ProtectedRoute>
            }
        />

        <Route
            path="/profile"
            element={
                <ProtectedRoute roles={["user", "admin"]}>
                    <Profile />
                </ProtectedRoute>
            }
        />
    </Routes>
  );
};
