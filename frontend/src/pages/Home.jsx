import React from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { createUser } from "../services/api.js";

const Home = () => {
  const navigate = useNavigate();
  const { auth, loginPatient } = useAuth();

  if (auth) {
    const dest = auth.role === "doctor" ? "/doctor/dashboard"
      : auth.role === "admin" ? "/admin/dashboard"
      : "/dashboard";
    return <Navigate to={dest} replace />;
  }

  const handleAnonymousStart = async () => {
    try {
      const user = await createUser();
      loginPatient(user._id, user.anonymousId);
    } catch {
      const fallback = "anon_" + Math.random().toString(36).slice(2, 10);
      loginPatient(fallback, fallback);
    }
    navigate("/dashboard");
  };

  return (
    <div className="home-fullscreen">
      <div className="home-inner">
        <div className="home-hero">
          <div className="home-logo">🧠</div>
          <h1 className="home-title">MindSupport</h1>
          <p className="home-subtitle">
            Anonymous, safe, and real-time mental health support — for everyone.
          </p>
        </div>

        <div className="home-cards">
          {/* Patient Card */}
          <div className="home-card patient-card">
            <div className="home-card-icon">🌿</div>
            <h2>Need Support?</h2>
            <p className="muted">
              Chat anonymously with a counselor. No account needed — your
              privacy is fully protected.
            </p>
            <button className="btn-primary btn-green" onClick={handleAnonymousStart}>
              Start Anonymous Support
            </button>
          </div>

          {/* Doctor Card */}
          <div className="home-card doctor-card">
            <div className="home-card-icon">🩺</div>
            <h2>Counselor Portal</h2>
            <p className="muted">
              Manage your sessions, connect with patients, and provide
              professional support.
            </p>
            <button className="btn-primary" onClick={() => navigate("/doctor/login")}>
              Doctor Login
            </button>
          </div>

          {/* Admin Card */}
          <div className="home-card admin-card">
            <div className="home-card-icon">🛡️</div>
            <h2>Admin Panel</h2>
            <p className="muted">
              Platform administration — manage doctors, sessions, and bookings.
            </p>
            <button className="btn-secondary" onClick={() => navigate("/admin/login")}>
              Admin Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
