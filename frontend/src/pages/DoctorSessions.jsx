import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getDoctorSlots } from "../services/api.js";

const STATUS_COLORS = {
  available: "#6ee7b7",
  booked: "#60a5fa",
  completed: "#9ca3af",
  cancelled: "#f87171"
};

const DoctorSessions = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDoctorSlots(auth.id)
      .then(setSlots)
      .catch(() => setError("Failed to load sessions."))
      .finally(() => setLoading(false));
  }, [auth.id]);

  return (
    <div className="page">
      <div className="page-header">
        <h2>My Sessions</h2>
        <button className="btn-primary" onClick={() => navigate("/doctor/create-session")}>
          + Create Slot
        </button>
      </div>

      {loading && <p className="muted">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && slots.length === 0 && (
        <div className="empty-state">
          <p>📅 No session slots yet.</p>
          <button className="btn-primary" onClick={() => navigate("/doctor/create-session")}>
            Create Your First Slot
          </button>
        </div>
      )}

      <div className="slots-list">
        {slots.map((s) => (
          <div key={s._id} className="slot-card">
            <div className="slot-info">
              <div className="slot-date">{s.date}</div>
              <div className="slot-time">{s.startTime} – {s.endTime}</div>
              <div className="slot-meta">
                Created by: <span style={{ textTransform: "capitalize" }}>{s.createdBy}</span>
              </div>
              {s.bookedByUserId && (
                <div className="slot-meta">
                  Patient: <strong>{s.bookedByUserId?.anonymousId || "Anonymous"}</strong>
                </div>
              )}
            </div>
            <div className="slot-actions">
              <span className="status-badge" style={{ color: STATUS_COLORS[s.status] }}>
                {s.status}
              </span>
              {s.status === "booked" && (
                <button className="btn-primary"
                  onClick={() => navigate(`/counselor/chat/${s._id}`, { state: { session: s } })}>
                  Join Chat
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorSessions;
