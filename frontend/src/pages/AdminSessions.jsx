import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminGetAllSessions, adminCancelSession } from "../services/api.js";

const STATUS_COLORS = {
  available: "#6ee7b7",
  booked: "#60a5fa",
  completed: "#9ca3af",
  cancelled: "#f87171"
};

const AdminSessions = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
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
    if (!window.confirm("Cancel this session?")) return;
    try {
      await adminCancelSession(id);
      load();
    } catch {
      setError("Failed to cancel session.");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>All Sessions</h2>
        <button className="btn-secondary" onClick={() => navigate("/admin/dashboard")}>← Back</button>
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
            {sessions.length === 0 && !loading ? (
              <tr><td colSpan={8} className="muted" style={{ textAlign: "center", padding: "1rem" }}>No sessions found.</td></tr>
            ) : (
              sessions.map((s) => (
                <tr key={s._id}>
                  <td>{s.doctorId?.name || "—"}</td>
                  <td>{s.doctorId?.specialization || "—"}</td>
                  <td>{s.date}</td>
                  <td>{s.startTime} – {s.endTime}</td>
                  <td style={{ textTransform: "capitalize" }}>{s.createdBy}</td>
                  <td>{s.bookedByUserId?.anonymousId || "—"}</td>
                  <td>
                    <span className="status-badge" style={{ color: STATUS_COLORS[s.status] }}>
                      {s.status}
                    </span>
                  </td>
                  <td>
                    {(s.status === "available" || s.status === "booked") && (
                      <button className="btn-danger" style={{ padding: "0.25rem 0.75rem", fontSize: "0.8rem" }}
                        onClick={() => handleCancel(s._id)}>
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

export default AdminSessions;
