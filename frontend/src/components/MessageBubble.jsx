import React from "react";

const MessageBubble = ({ message, currentSender = "user" }) => {
  const isCurrentSender = message.sender === currentSender;

  return (
    <div
      className={`message-row ${isCurrentSender ? "align-right" : "align-left"}`}
    >
      <div
        className={`message-bubble ${
          isCurrentSender ? "user" : "counselor"
        }`}
      >
        <div className="message-text">{message.message}</div>
        <div className="message-meta">
          <span>{isCurrentSender ? "You" : message.sender}</span>
          <span>
            {new Date(message.timestamp || Date.now()).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit"
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

