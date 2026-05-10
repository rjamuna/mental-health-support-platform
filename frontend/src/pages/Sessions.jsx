import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSessions } from "../services/api.js";
import { getAnonymousId, formatDateTime } from "../utils/helpers.js";

const Sessions = () => {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const anonymousId = getAnonymousId();
      if (!anonymousId) {
        navigate("/login");
        return;
      }
      try {
        const data = await getSessions(anonymousId);
        setSessions(data || []);
      } catch (e) {
        setError("Failed to load sessions.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [navigate]);

  const handleJoinChat = (session) => {
    navigate(`/chat/${session._id}`, { state: { session } });
  };

  const handleViewDetails = (session) => {
    navigate(`/session/${session._id}`, { state: { session } });
  };

  return (
    <div className="page">
      <h2>Your Sessions</h2>
      {loading && <p>Loading sessions...</p>}
      {error && <p className="error">{error}</p>}
      {sessions.length === 0 && !loading && (
        <p className="muted">No sessions found yet.</p>
      )}
      <div className="list">
        {sessions.map((s) => (
          <div key={s._id} className="card list-item">
            <div>
              <h3>{s.counselorId?.name || "Counselor"}</h3>
              <p className="muted">
                {formatDateTime(s.date, s.time)} • {s.status}
              </p>
            </div>
            <div className="card-actions">
              <button onClick={() => handleJoinChat(s)}>Join Chat</button>
              <button className="secondary" onClick={() => handleViewDetails(s)}>
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sessions;

