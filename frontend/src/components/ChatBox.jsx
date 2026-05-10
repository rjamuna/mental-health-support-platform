import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble.jsx";
import { scrollToBottom } from "../utils/helpers.js";

const ChatBox = ({
  messages,
  inputValue,
  onChangeInput,
  onSend,
  currentSender = "user"
}) => {
  const listRef = useRef(null);

  useEffect(() => {
    scrollToBottom(listRef.current);
  }, [messages]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages" ref={listRef}>
        {messages.map((m) => (
          <MessageBubble
            key={m._id || `${m.sender}-${m.timestamp}`}
            message={m}
            currentSender={currentSender}
          />
        ))}
      </div>
      <div className="chat-input-row">
        <textarea
          rows={2}
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => onChangeInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={onSend}>Send</button>
      </div>
    </div>
  );
};

export default ChatBox;

