import { Navigate } from "react-router-dom";
import { isTokenValid, getRoleFromToken } from "../../Backend/Utils/auth";

const ProtectedRoute = ({ children, requiredRole }) => {
  const tokenIsValid = isTokenValid();
  const userRole = getRoleFromToken();

  if (!tokenIsValid) {
    console.log("Token missing or expired — redirecting to login");
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    console.log(`Unauthorized role (${userRole}) — redirecting to login`);
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
