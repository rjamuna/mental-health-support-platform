import { io } from "socket.io-client";

// In a real deployment, this should come from environment configuration.
const SOCKET_URL = "https://mental-health-support-platform-2yvy.onrender.com";

const socket = io(SOCKET_URL, {
  autoConnect: true
});

export default socket;

