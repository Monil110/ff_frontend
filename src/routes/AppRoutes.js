import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Auth pages
import Login from "../auth/Login";
import Signup from "../auth/Signup";

// App pages
import Landing from "../pages/Landing";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Workouts from "../pages/Workouts";
import Diet from "../pages/Diet";
import Schedule from "../pages/Schedule";
import Reports from "../pages/Reports";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/workouts"
        element={
          <ProtectedRoute>
            <Workouts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/diet"
        element={
          <ProtectedRoute>
            <Diet />
          </ProtectedRoute>
        }
      />

      <Route
        path="/schedule"
        element={
          <ProtectedRoute>
            <Schedule />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Reports />
          </ProtectedRoute>
        }
      />

      {/* Catch-all route */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;
