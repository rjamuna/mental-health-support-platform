const ChatLog = require("../models/ChatLog");
const { encryptText, decryptText } = require("../utils/encryption");

const initializeChatSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    // Join a room by sessionId
    socket.on("join_session", (sessionId) => {
      if (!sessionId) return;
      socket.join(sessionId);
      console.log(`Socket ${socket.id} joined session ${sessionId}`);
    });

    // Receive and broadcast message
    socket.on("send_message", async (payload) => {
      try {
        const { sessionId, sender, message } = payload || {};

        if (!sessionId || !sender || !message) {
          return;
        }

        const encryptedMessage = encryptText(message);

        const chatEntry = await ChatLog.create({
          sessionId,
          sender,
          message: encryptedMessage
        });

        const outgoing = {
          _id: chatEntry._id,
          sessionId,
          sender,
          message,
          timestamp: chatEntry.timestamp
        };

        // Broadcast to the room
        io.to(sessionId).emit("receive_message", outgoing);
      } catch (error) {
        console.error("Error handling send_message:", error);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = initializeChatSocket;

