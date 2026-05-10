import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const handleLogout = () => { logout(); navigate("/"); };

  const cards = [
    { icon: "🗓️", title: "Available Sessions", desc: "Browse open slots and book an appointment with a counselor.", path: "/available-sessions", primary: true },
    { icon: "📋", title: "My Bookings", desc: "View your upcoming and past booked sessions.", path: "/sessions", primary: false },
    { icon: "👩‍⚕️", title: "Find Counselors", desc: "Browse all registered counselors and their specializations.", path: "/counselors", primary: false },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2>Welcome 👋</h2>
          <p className="muted">Your anonymous ID: <strong>{auth?.id}</strong></p>
        </div>
        <button className="btn-danger" onClick={handleLogout}>End Session</button>
      </div>

      <div className="dashboard-cards">
        {cards.map((c) => (
          <div key={c.title} className="dash-card" onClick={() => navigate(c.path)}>
            <div className="dash-card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p className="muted">{c.desc}</p>
            <button className={c.primary ? "btn-primary btn-green" : "btn-secondary"}>Open</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
