import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import socket from "../socket/socket.js";
import { getChatHistory } from "../services/api.js";
import ChatBox from "../components/ChatBox.jsx";

const CounselorChat = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const { state } = useLocation();
  const { auth } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  const sender = auth?.role === "doctor" ? "counselor" : "user";

  useEffect(() => {
    if (!auth) { navigate("/"); return; }

    getChatHistory(sessionId)
      .then((h) => setMessages(h || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [sessionId, auth, navigate]);

  useEffect(() => {
    socket.emit("join_session", sessionId);
    const handleReceive = (msg) => setMessages((prev) => [...prev, msg]);
    socket.on("receive_message", handleReceive);
    return () => socket.off("receive_message", handleReceive);
  }, [sessionId]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    socket.emit("send_message", { sessionId, sender, message: trimmed });
    setInput("");
  };

  const session = state?.session;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>{auth?.role === "doctor" ? "Patient Chat" : "Counselor Chat"}</h2>
          {session && (
            <p className="muted" style={{ margin: 0 }}>
              {auth?.role === "doctor"
                ? `Patient: ${session.bookedByUserId?.anonymousId || "Anonymous"}`
                : `Dr. ${session.doctorId?.name || ""} — ${session.doctorId?.specialization || ""}`}
              {" · "}{session.date} {session.startTime}–{session.endTime}
            </p>
          )}
        </div>
        <button className="btn-secondary" onClick={() => navigate(-1)}>← Back</button>
      </div>

      {loading && <p className="muted">Loading chat history...</p>}
      <ChatBox
        messages={messages}
        inputValue={input}
        onChangeInput={setInput}
        onSend={handleSend}
        currentSender={sender}
      />
    </div>
  );
};

export default CounselorChat;
