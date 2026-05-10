import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const handleLogout = () => { logout(); navigate("/"); };

  const cards = [
    { icon: "👨‍⚕️", title: "Manage Doctors", desc: "Add or remove doctors from the platform.", path: "/admin/doctors", color: "#3b82f6" },
    { icon: "📅", title: "Create Session", desc: "Create available session slots for any doctor.", path: "/admin/create-session", color: "#059669" },
    { icon: "📋", title: "All Sessions", desc: "View, filter, and cancel sessions across the platform.", path: "/admin/sessions", color: "#8b5cf6" },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2>Welcome, <span className="highlight">{auth?.name}</span> 🛡️</h2>
          <p className="muted">Platform administration panel — full control over doctors and sessions.</p>
        </div>
        <button className="btn-danger" onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-cards">
        {cards.map((c) => (
          <div key={c.path} className="dash-card" onClick={() => navigate(c.path)}
            style={{ "--card-accent": c.color }}>
            <div className="dash-card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p className="muted">{c.desc}</p>
            <button className="btn-primary" style={{ background: c.color }}>Open</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
