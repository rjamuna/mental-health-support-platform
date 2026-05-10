import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const handleLogout = () => { logout(); navigate("/"); };

  const cards = [
    { icon: "➕", title: "Create Free Session", desc: "Add a new available time slot for patients to book.", path: "/doctor/create-session", primary: true },
    { icon: "📋", title: "My Sessions", desc: "View all your session slots and their booking status.", path: "/doctor/sessions", primary: true },
    { icon: "💬", title: "Join Chat", desc: "Open a booked session and start chatting with a patient.", path: "/doctor/sessions", primary: false },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2>Welcome, <span className="highlight">{auth?.name || "Doctor"}</span> 👋</h2>
          <p className="muted">Manage your sessions and support your patients.</p>
        </div>
        <button className="btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-cards">
        {cards.map((c) => (
          <div key={c.title} className="dash-card" onClick={() => navigate(c.path)}>
            <div className="dash-card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p className="muted">{c.desc}</p>
            <button className={c.primary ? "btn-primary" : "btn-secondary"}>Open</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorDashboard;
