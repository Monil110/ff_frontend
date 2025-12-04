import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { uid, loading } = useAuthContext();

  // Still checking Firebase auth → show nothing yet
  if (loading) return null;

  // Not logged in → redirect to login
  if (!uid) return <Navigate to="/login" replace />;

  // Logged in → allow access
  return children;
};

export default ProtectedRoute;
