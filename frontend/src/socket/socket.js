import { io } from "socket.io-client";

// In a real deployment, this should come from environment configuration.
const SOCKET_URL = "http://localhost:5000";

const socket = io(SOCKET_URL, {
  autoConnect: true
});

export default socket;

