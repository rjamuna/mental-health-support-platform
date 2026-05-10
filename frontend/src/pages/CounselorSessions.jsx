import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllSessions } from "../services/api.js";
import { formatDateTime } from "../utils/helpers.js";

const CounselorSessions = () => {
  const navigate = useNavigate();
  const counselorId = localStorage.getItem("doctorId") || localStorage.getItem("counselorId");
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSessions = async () => {
      if (!counselorId) {
        navigate("/doctor/login");
        return;
      }

      try {
        const allSessions = await getAllSessions();
        const filtered = allSessions.filter((session) => {
          const sessionCounselorId =
            typeof session.counselorId === "string"
              ? session.counselorId
              : session.counselorId?._id;
          return sessionCounselorId === counselorId;
        });
        setSessions(filtered);
      } catch (err) {
        setError("Unable to fetch counselor sessions.");
      } finally {
        setLoading(false);
      }
    };

    loadSessions();
  }, [counselorId, navigate]);

  return (
    <div className="page">
      <h2>Counselor Sessions</h2>
      {loading && <p>Loading sessions...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && sessions.length === 0 && (
        <p className="muted">No sessions assigned yet.</p>
      )}

      <div className="list">
        {sessions.map((session) => (
          <div key={session._id} className="card list-item">
            <div>
              <h3>User: {session.userId?.anonymousId || session.userId}</h3>
              <p className="muted">
                {formatDateTime(session.date, session.time)} • {session.status}
              </p>
            </div>
            <button
              onClick={() =>
                navigate(`/counselor/chat/${session._id}`, {
                  state: { session }
                })
              }
            >
              Join Chat
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CounselorSessions;

