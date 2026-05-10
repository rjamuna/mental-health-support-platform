import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminGetAllSessions, adminCancelSession } from "../services/api.js";

const STATUS_COLORS = {
  available: "#6ee7b7",
  booked: "#60a5fa",
  completed: "#9ca3af",
  cancelled: "#f87171",
};

const ManageSessions = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    adminGetAllSessions()
      .then(setSessions)
      .catch(() => setError("Failed to load sessions."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this session? This cannot be undone.")) return;
    try {
      await adminCancelSession(id);
      load();
    } catch {
      setError("Failed to cancel session.");
    }
  };

  const filtered = filter === "all" ? sessions : sessions.filter((s) => s.status === filter);

  const counts = sessions.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="page">
      <div className="page-header">
        <h2>Manage Sessions</h2>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn-primary" onClick={() => navigate("/admin/create-session")}>
            + Create Slot
          </button>
          <button className="btn-secondary" onClick={() => navigate("/admin/dashboard")}>← Back</button>
        </div>
      </div>

      {/* Stats row */}
      <div className="stats-row">
        {["available", "booked", "completed", "cancelled"].map((s) => (
          <div key={s} className="stat-chip" style={{ borderColor: STATUS_COLORS[s] }}>
            <span style={{ color: STATUS_COLORS[s], fontWeight: 600 }}>{counts[s] || 0}</span>
            <span className="muted" style={{ fontSize: "0.8rem", textTransform: "capitalize" }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="filter-tabs">
        {["all", "available", "booked", "completed", "cancelled"].map((f) => (
          <button
            key={f}
            className={filter === f ? "filter-tab active" : "filter-tab"}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading && <p className="muted">Loading sessions...</p>}
      {error && <p className="error">{error}</p>}

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Date</th>
              <th>Time</th>
              <th>Created By</th>
              <th>Patient</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && !loading ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "1.5rem", color: "#9ca3af" }}>
                  No sessions found.
                </td>
              </tr>
            ) : (
              filtered.map((s) => (
                <tr key={s._id}>
                  <td>{s.doctorId?.name || "—"}</td>
                  <td>{s.doctorId?.specialization || "—"}</td>
                  <td>{s.date}</td>
                  <td>{s.startTime} – {s.endTime}</td>
                  <td style={{ textTransform: "capitalize" }}>{s.createdBy}</td>
                  <td>{s.bookedByUserId?.anonymousId || "—"}</td>
                  <td>
                    <span className="status-badge" style={{ color: STATUS_COLORS[s.status] }}>
                      ● {s.status}
                    </span>
                  </td>
                  <td>
                    {(s.status === "available" || s.status === "booked") && (
                      <button
                        className="btn-sm-danger"
                        onClick={() => handleCancel(s._id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageSessions;
