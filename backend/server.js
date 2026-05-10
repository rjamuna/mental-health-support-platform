const http = require("http");
const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Server } = require("socket.io");

// Load environment variables
dotenv.config();

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const counselorRoutes = require("./routes/counselorRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const chatRoutes = require("./routes/chatRoutes");
const availableSessionRoutes = require("./routes/availableSessionRoutes");
const adminRoutes = require("./routes/adminRoutes");
const initializeChatSocket = require("./sockets/chatSocket");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
connectDB();

// Routes
app.use("/api/users", userRoutes);
app.use("/api/counselors", counselorRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/available-sessions", availableSessionRoutes);
app.use("/api/admin", adminRoutes);

// Basic health check
app.get("/", (req, res) => {
  res.json({ message: "Mental Health Support Platform API is running" });
});

// Create HTTP server and attach Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

initializeChatSocket(io);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

