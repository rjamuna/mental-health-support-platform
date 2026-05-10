import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const NAV_LINKS = {
  patient: [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/available-sessions", label: "Sessions" },
    { to: "/counselors", label: "Counselors" },
  ],
  doctor: [
    { to: "/doctor/dashboard", label: "Dashboard" },
    { to: "/doctor/create-session", label: "Create Session" },
    { to: "/doctor/sessions", label: "My Sessions" },
  ],
  admin: [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/doctors", label: "Doctors" },
    { to: "/admin/create-session", label: "Create Session" },
    { to: "/admin/sessions", label: "All Sessions" },
  ],
};

const Navbar = () => {
  const navigate = useNavigate();
  const { auth, logout } = useAuth();

  const handleLogout = () => { logout(); navigate("/"); };

  const links = NAV_LINKS[auth?.role] || [];
  const homeLink = auth?.role === "doctor" ? "/doctor/dashboard"
    : auth?.role === "admin" ? "/admin/dashboard"
    : "/dashboard";

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to={homeLink} className="navbar-brand">🧠 MindSupport</Link>
      </div>
      <div className="navbar-right">
        {links.map(({ to, label }) => (
          <Link key={to} to={to} className="navbar-link">{label}</Link>
        ))}
        {auth?.role === "admin" && (
          <span className="navbar-user">🛡️ {auth.name}</span>
        )}
        {auth?.role === "doctor" && (
          <span className="navbar-user">Dr. {auth.name}</span>
        )}
        <button className="navbar-logout" onClick={handleLogout}>
          {auth?.role === "patient" ? "End Session" : "Logout"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
