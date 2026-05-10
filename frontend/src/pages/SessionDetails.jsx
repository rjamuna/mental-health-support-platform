import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { getChatHistory } from "../services/api.js";
import { formatDateTime } from "../utils/helpers.js";
import MessageBubble from "../components/MessageBubble.jsx";

const SessionDetails = () => {
  const { id: sessionId } = useParams();
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const session = location.state?.session;

  useEffect(() => {
    const load = async () => {
      try {
        const history = await getChatHistory(sessionId);
        setMessages(history || []);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [sessionId]);

  return (
    <div className="page">
      <h2>Session Details</h2>
      {session && (
        <div className="card">
          <h3>{session.counselorId?.name || "Counselor"}</h3>
          <p className="muted">
            {formatDateTime(session.date, session.time)} • {session.status}
          </p>
        </div>
      )}
      {loading && <p>Loading chat history...</p>}
      <div className="chat-messages readonly">
        {messages.map((m) => (
          <MessageBubble key={m._id} message={m} />
        ))}
      </div>
    </div>
  );
};

export default SessionDetails;

