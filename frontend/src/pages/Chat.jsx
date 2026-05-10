import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import socket from "../socket/socket.js";
import { getChatHistory } from "../services/api.js";
import ChatBox from "../components/ChatBox.jsx";

const Chat = () => {
  const { sessionId } = useParams();
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await getChatHistory(sessionId);
        setMessages(history || []);
      } catch {
        // history failures should not block live chat
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, [sessionId]);

  useEffect(() => {
    socket.emit("join_session", sessionId);

    const handler = (message) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on("receive_message", handler);

    return () => {
      socket.off("receive_message", handler);
    };
  }, [sessionId]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    socket.emit("send_message", {
      sessionId,
      sender: "user",
      message: trimmed
    });
    setInput("");
  };

  const counselorName = location.state?.session?.counselorId?.name;

  return (
    <div className="page">
      <h2>Chat {counselorName ? `with ${counselorName}` : ""}</h2>
      {loading && <p>Loading chat history...</p>}
      <ChatBox
        messages={messages}
        inputValue={input}
        onChangeInput={setInput}
        onSend={handleSend}
      />
    </div>
  );
};

export default Chat;

