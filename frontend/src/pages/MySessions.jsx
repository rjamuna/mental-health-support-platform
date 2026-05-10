import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getPatientBookings } from "../services/api.js";

const STATUS_COLORS = {
  available: "#6ee7b7",
  booked: "#60a5fa",
  completed: "#9ca3af",
  cancelled: "#f87171",
};

const MySessions = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPatientBookings(auth.id)
      .then(setSessions)
      .catch(() => setError("Failed to load your sessions."))
      .finally(() => setLoading(false));
  }, [auth.id]);

  return (
    <div className="page">
      <div className="page-header">
        <h2>My Booked Sessions</h2>
        <button className="btn-primary btn-green" onClick={() => navigate("/available-sessions")}>
          + Book New Session
        </button>
      </div>

      {loading && <p className="muted">Loading your sessions...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && sessions.length === 0 && (
        <div className="empty-state">
          <p>📋 No booked sessions yet.</p>
          <p className="muted">Browse available slots and book your first session.</p>
          <button className="btn-primary btn-green" onClick={() => navigate("/available-sessions")}>
            Browse Available Sessions
          </button>
        </div>
      )}

      <div className="slots-list">
        {sessions.map((s) => (
          <div key={s._id} className="slot-card">
            <div className="slot-info">
              <div className="slot-doctor">{s.doctorId?.name || "Doctor"}</div>
              <div className="slot-spec muted">{s.doctorId?.specialization}</div>
              <div className="slot-date">{s.date}</div>
              <div className="slot-time">{s.startTime} – {s.endTime}</div>
            </div>
            <div className="slot-actions">
              <span className="status-badge" style={{ color: STATUS_COLORS[s.status] || "#9ca3af" }}>
                {s.status}
              </span>
              {s.status === "booked" && (
                <button
                  className="btn-primary"
                  onClick={() => navigate(`/chat/${s._id}`, { state: { session: s } })}
                >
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

export default MySessions;
