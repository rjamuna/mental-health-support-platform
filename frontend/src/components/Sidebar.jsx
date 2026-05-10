import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const SIDEBAR_LINKS = {
  patient: [
    { to: "/dashboard", label: "🏠 Dashboard" },
    { to: "/available-sessions", label: "🗓️ Available Sessions" },
    { to: "/sessions", label: "📋 My Bookings" },
    { to: "/counselors", label: "👩⚕️ Counselors" },
  ],
  doctor: [
    { to: "/doctor/dashboard", label: "🏠 Dashboard" },
    { to: "/doctor/create-session", label: "➕ Create Session" },
    { to: "/doctor/sessions", label: "📋 My Sessions" },
  ],
  admin: [
    { to: "/admin/dashboard", label: "🏠 Dashboard" },
    { to: "/admin/doctors", label: "👨⚕️ Manage Doctors" },
    { to: "/admin/create-session", label: "📅 Create Session" },
    { to: "/admin/sessions", label: "📋 All Sessions" },
  ],
};

const Sidebar = () => {
  const { auth } = useAuth();
  const links = SIDEBAR_LINKS[auth?.role] || [];

  return (
    <aside className="sidebar">
      <nav>
        <ul>
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => isActive ? "active" : ""}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
