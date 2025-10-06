import Login from "./Login";
import Dashboard from "./AdminDashboard/Dashboard";
import CMDashboard from "./ContentManagerDashboard/CMDashboard";
import ProtectedRoute from "./ProtectedRoute";
import { Routes, Route } from "react-router-dom";
import InternalLibrary from "./pages/ResourceLibraryInternal";
import ExternalLibrary from "./pages/ResourceLibrary";
import ForgotPassword from "./Components/PasswordReset/ForgotPassword";
import VerifyOtp from "./Components/PasswordReset/VerifyOtp";
import ResetPassword from "./Components/PasswordReset/ResetPassword";
import { ProfileProvider } from "./Context/ProfileContext";
import "./app.css"
 

function App() {
  return (
    <ProfileProvider>
    <Routes>
      <Route path="/" element={<ExternalLibrary/>} />
      <Route path="/login" element={<Login />} />

      <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/verifyotp" element={<VerifyOtp />} />
      <Route path="/resetpassword" element={<ResetPassword />} />

      <Route
        path="/admin/*"
        element={
          <ProtectedRoute requiredRole="admin">
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/content-manager/*"
        element={
          <ProtectedRoute requiredRole="contentmanager">
            <CMDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/internal-library"
        element={
          <ProtectedRoute requiredRole= "internaluser">
            <InternalLibrary/>
          </ProtectedRoute>
        }
      />
    </Routes>
    </ProfileProvider>
  );
}

export default App;
