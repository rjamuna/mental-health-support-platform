import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";

// Public pages
import Home from "./pages/Home.jsx";
import DoctorLogin from "./pages/DoctorLogin.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";

// Patient pages
import Dashboard from "./pages/Dashboard.jsx";
import AvailableSessions from "./pages/AvailableSessions.jsx";
import MySessions from "./pages/MySessions.jsx";
import Counselors from "./pages/Counselors.jsx";
import CounselorChat from "./pages/CounselorChat.jsx";

// Doctor pages
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import DoctorCreateSession from "./pages/DoctorCreateSession.jsx";
import DoctorSessions from "./pages/DoctorSessions.jsx";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ManageDoctors from "./pages/ManageDoctors.jsx";
import AdminCreateSession from "./pages/AdminCreateSession.jsx";
import ManageSessions from "./pages/ManageSessions.jsx";

const PUBLIC_PATHS = ["/", "/doctor/login", "/admin/login"];

const P = ({ role, children }) => <ProtectedRoute role={role}>{children}</ProtectedRoute>;

const AppShell = () => {
  const { auth } = useAuth();
  const { pathname } = useLocation();

  const isPublic = PUBLIC_PATHS.includes(pathname);
  const showChrome = auth && !isPublic;

  return (
    <div className="app-container">
      {showChrome && <Navbar />}
      <div className={showChrome ? "app-body" : ""}>
        {showChrome && <Sidebar />}
        <main className={showChrome ? "app-main" : ""}>
          <Routes>
            {/* ── Public ── */}
            <Route path="/" element={<Home />} />
            <Route path="/doctor/login" element={<DoctorLogin />} />
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* ── Patient ── */}
            <Route path="/dashboard" element={<P role="patient"><Dashboard /></P>} />
            <Route path="/available-sessions" element={<P role="patient"><AvailableSessions /></P>} />
            <Route path="/sessions" element={<P role="patient"><MySessions /></P>} />
            <Route path="/counselors" element={<P role="patient"><Counselors /></P>} />
            <Route path="/chat/:sessionId" element={<P role="patient"><CounselorChat /></P>} />

            {/* ── Doctor ── */}
            <Route path="/doctor/dashboard" element={<P role="doctor"><DoctorDashboard /></P>} />
            <Route path="/doctor/create-session" element={<P role="doctor"><DoctorCreateSession /></P>} />
            <Route path="/doctor/sessions" element={<P role="doctor"><DoctorSessions /></P>} />
            <Route path="/counselor/chat/:sessionId" element={<P role="doctor"><CounselorChat /></P>} />

            {/* ── Admin ── */}
            <Route path="/admin/dashboard" element={<P role="admin"><AdminDashboard /></P>} />
            <Route path="/admin/doctors" element={<P role="admin"><ManageDoctors /></P>} />
            <Route path="/admin/create-session" element={<P role="admin"><AdminCreateSession /></P>} />
            <Route path="/admin/sessions" element={<P role="admin"><ManageSessions /></P>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <AppShell />
  </AuthProvider>
);

export default App;
